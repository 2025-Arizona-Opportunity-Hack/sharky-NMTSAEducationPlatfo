// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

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
export const googleProvider = new GoogleAuthProvider();

// Admin credentials (hardcoded for now)
export const ADMIN_CREDENTIALS = {
  email: import.meta.env.VITE_ADMIN_EMAIL,
  password: import.meta.env.VITE_ADMIN_PASSWORD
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

    // Prepare user data - prioritize additionalData.displayName over user.displayName
    const displayName = additionalData.displayName || user.displayName || user.email?.split('@')[0] || 'User';

    const userData = {
      uid: user.uid,
      email: user.email,
      displayName: displayName,
      photoURL: user.photoURL || null,
      role: user.email === ADMIN_CREDENTIALS.email ? 'admin' : 'client', // Default to client
      profileComplete: false,
      createdAt: userSnap.exists() ? userSnap.data().createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...additionalData
    };

    // Only create if user doesn't exist, otherwise update
    try {
      if (!userSnap.exists()) {
        await setDoc(userRef, userData);
        console.log('User saved to Firestore:', userData);
      } else {
        // Update existing user with new data (merge to preserve existing fields)
        await setDoc(userRef, userData, { merge: true });
        console.log('User updated in Firestore:', userData);
      }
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

    // Get existing user data to preserve createdAt
    const existingUser = await getDoc(userRef);
    const createdAt = existingUser.exists() ? existingUser.data().createdAt : new Date().toISOString();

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
      createdAt: createdAt, // Preserve original createdAt
      updatedAt: new Date().toISOString(),
    };

    await setDoc(userRef, userData, { merge: true });
    console.log('User profile saved successfully');
    return userData;
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
};

// Helper function to get user profile
export const getUserProfile = async (uid) => {
  if (!uid) return null;

  try {
    const userRef = doc(db, "users", uid);

    // Add timeout to prevent infinite loading - 2 second max
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 2000)
    );

    const userSnap = await Promise.race([
      getDoc(userRef),
      timeoutPromise
    ]);

    if (userSnap.exists()) {
      return userSnap.data();
    }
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