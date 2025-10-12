// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, Timestamp, getDocs, updateDoc, deleteDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytesResumable, getDownloadURL, deleteObject } from "firebase/storage";

// Your web app's Firebase configuration using environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Log config to verify env variables are loaded
console.log('Firebase Config Check:', {
  hasApiKey: !!firebaseConfig.apiKey,
  hasAuthDomain: !!firebaseConfig.authDomain,
  hasProjectId: !!firebaseConfig.projectId,
  projectId: firebaseConfig.projectId
});

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Firebase initialization error:', error);
  throw error;
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export { app };

export const uploadResource = async ({ file, shareType, selectedRoles, selectedUsers, isPaid = false, currentUser }) => {
  if (!file) throw new Error('No file provided');
  if (shareType === 'role' && (!selectedRoles || selectedRoles.length === 0)) throw new Error('No roles selected');
  if (shareType === 'user' && (!selectedUsers || selectedUsers.length === 0)) throw new Error('No users selected');
  if (!currentUser) throw new Error('User must be authenticated');

  console.log('uploadResource: Starting upload for user:', currentUser.uid);
  
  const storageRef = ref(storage, `resources/${Date.now()}_${file.name}`);
  
  console.log('uploadResource: Storage ref created:', storageRef.toString());
  
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log('Upload progress:', progress + '%');
      },
      (err) => {
        console.error('Upload failed:', err);
        console.error('Error code:', err.code);
        console.error('Error message:', err.message);
        reject(err);
      },
      async () => {
        try {
          console.log('Upload completed, getting download URL...');
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          console.log('Download URL obtained:', url);
          
          console.log('Saving metadata to Firestore...');
          await addDoc(collection(db, 'resources'), {
            name: file.name,
            url,
            type: file.type,
            sharedWith: shareType === 'role' ? { roles: selectedRoles } : { users: selectedUsers },
            isPaid: isPaid,
            uploadedAt: Timestamp.now(),
            uploadedBy: currentUser?.uid || null,
          });
          console.log('Metadata saved successfully');
          resolve(url);
        } catch (err) {
          console.error('Error in upload completion:', err);
          reject(err);
        }
      }
    );
  });
};





// Admin credentials from environment variables
// Note: These are only used for client-side role comparison, not for authentication
export const ADMIN_CREDENTIALS = {
  email: import.meta.env.VITE_ADMIN_EMAIL || 'admin@nmtsa.edu'
};

// Simple hash function for sensitive data (client-side obfuscation)
// Note: For production, use server-side encryption
const hashData = async (data) => {
  if (!data) return null;
  try {
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data);
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  } catch (error) {
    console.error('Hashing error:', error);
    return data; // Fallback to original data if hashing fails
  }
};

// Helper function to save user to Firestore (initial signup)
export const saveUserToFirestore = async (user, additionalData = {}) => {
  if (!user) return;

  try {
    const userRef = doc(db, "users", user.uid);

    // Try to get existing user document
    let userSnap;
    try {
      userSnap = await getDoc(userRef);
    } catch (error) {
      console.warn('Firestore read permission denied. User data will not be persisted to Firestore.', error);
      return; // Exit gracefully - authentication still works
    }

    // If user already exists, just return (don't overwrite)
    if (userSnap.exists()) {
      console.log('User already exists in Firestore, skipping save');
      return;
    }

    // Prepare user data - prioritize additionalData.displayName over user.displayName
    const displayName = additionalData.displayName || user.displayName || user.email?.split('@')[0] || 'User';

    const userData = {
      uid: user.uid,
      email: user.email,
      displayName: displayName,
      photoURL: user.photoURL || null,
      role: user.email === ADMIN_CREDENTIALS.email ? 'admin' : 'client', // Default to client
      profileComplete: false, // Will be set to true after profile setup
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...additionalData
    };

    // Create new user document
    try {
      await setDoc(userRef, userData);
      console.log('New user created in Firestore:', { uid: userData.uid, email: userData.email, profileComplete: userData.profileComplete });
    } catch (error) {
      console.error('Firestore write error:', error);
      console.error('Error details:', {
        code: error.code,
        message: error.message,
        userId: user.uid
      });
      throw error; // Throw to let calling code handle it
    }
  } catch (error) {
    console.error('Firestore operation failed:', error);
    throw error; // Propagate error to calling code
  }
};

// Helper function to save complete user profile
export const saveUserProfile = async (uid, profileData) => {
  if (!uid) throw new Error('User ID is required');

  try {
    const userRef = doc(db, "users", uid);

    // Hash sensitive information
    const hashedPhone = await hashData(profileData.phone);
    const hashedDOB = await hashData(profileData.dateOfBirth);

    const userData = {
      uid,
      email: profileData.email,
      displayName: profileData.displayName,
      photoURL: profileData.photoURL,
      phone: hashedPhone, // Store hashed phone
      dateOfBirth: hashedDOB, // Store hashed DOB
      address: profileData.address || '',
      city: profileData.city || '',
      state: profileData.state || '',
      zipCode: profileData.zipCode || '',
      role: profileData.role || (profileData.email === ADMIN_CREDENTIALS.email ? 'admin' : 'client'), // Use provided role or default
      profileComplete: true,
      updatedAt: new Date().toISOString(),
    };

    // Use merge: true to preserve any existing fields (like createdAt)
    await setDoc(userRef, userData, { merge: true });
    console.log('User profile saved successfully:', { uid, profileComplete: true });
    return userData;
  } catch (error) {
    console.error('Error saving user profile:', error);
    console.error('Error details:', {
      code: error.code,
      message: error.message,
      stack: error.stack
    });
    throw error;
  }
};

// Helper function to get user profile
export const getUserProfile = async (uid) => {
  if (!uid) return null;

  try {
    const userRef = doc(db, "users", uid);

    // Add timeout to prevent infinite loading - 5 second max
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 5000)
    );

    const userSnap = await Promise.race([
      getDoc(userRef),
      timeoutPromise
    ]);

    if (userSnap.exists()) {
      const data = userSnap.data();
      console.log('Profile data retrieved:', {
        uid: data.uid,
        email: data.email,
        profileComplete: data.profileComplete
      });
      return data;
    }
    console.log('No profile document found for user:', uid);
    return null;
  } catch (error) {
    console.warn('Error getting user profile (non-critical):', error.message);
    // Return null to allow app to continue - profile will be treated as incomplete
    return null;
  }
};

// Helper function to update user profile
export const updateUserProfile = async (uid, updates) => {
  if (!uid) throw new Error('User ID is required');

  try {
    const userRef = doc(db, "users", uid);

    // Hash sensitive fields if they're being updated
    const updatedData = { ...updates };
    if (updates.phone) {
      updatedData.phone = await hashData(updates.phone);
    }
    if (updates.dateOfBirth) {
      updatedData.dateOfBirth = await hashData(updates.dateOfBirth);
    }

    updatedData.updatedAt = new Date().toISOString();

    await setDoc(userRef, updatedData, { merge: true });
    console.log('User profile updated successfully');
    return updatedData;
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// Helper function to get all resources from Firestore
export const getResources = async () => {
  try {
    const resourcesSnapshot = await getDocs(collection(db, 'resources'));
    const resources = [];
    
    resourcesSnapshot.forEach((doc) => {
      resources.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    console.log('Resources fetched:', resources.length);
    return resources;
  } catch (error) {
    console.error('Error fetching resources:', error);
    throw error;
  }
};

// Helper function to update resource metadata in Firestore
export const updateResource = async (resourceId, updates) => {
  if (!resourceId) throw new Error('Resource ID is required');

  try {
    const resourceRef = doc(db, 'resources', resourceId);
    
    const updateData = {
      ...updates,
      updatedAt: Timestamp.now(),
    };

    await setDoc(resourceRef, updateData, { merge: true });
    console.log('Resource updated successfully:', resourceId);
    return updateData;
  } catch (error) {
    console.error('Error updating resource:', error);
    throw error;
  }
};

// Helper function to delete a resource from Firestore and Storage
export const deleteResource = async (resourceId, resourceUrl) => {
  if (!resourceId) throw new Error('Resource ID is required');

  try {
    // Delete from Firestore
    const resourceRef = doc(db, 'resources', resourceId);
    await deleteDoc(resourceRef);
    console.log('Resource deleted from Firestore:', resourceId);
    
    // Delete from Storage if URL is provided
    if (resourceUrl) {
      try {
        // Extract the storage path from the URL
        const url = new URL(resourceUrl);
        const pathMatch = url.pathname.match(/\/o\/(.+?)\?/);
        if (pathMatch) {
          const storagePath = decodeURIComponent(pathMatch[1]);
          const storageRef = ref(storage, storagePath);
          await deleteObject(storageRef);
          console.log('Resource deleted from Storage:', storagePath);
        }
      } catch (storageError) {
        console.warn('Could not delete from storage (file may not exist):', storageError);
        // Continue even if storage deletion fails
      }
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting resource:', error);
    throw error;
  }
};