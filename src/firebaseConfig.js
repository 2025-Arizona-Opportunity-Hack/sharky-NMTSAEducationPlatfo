// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, Timestamp, getDocs, updateDoc, deleteDoc, query, where } from "firebase/firestore";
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

// Courses and Materials Management
export const insertMockDataToFirestore = async () => {
  try {
    // Insert courses
    const coursesData = [
      {
        id: '1',
        title: 'Therapy Programs',
        description: 'The core service NMTSA offers is individualized Neurologic Music Therapy sessions. Most often, these are weekly, hour-long, one-on-one sessions with the client\'s regular NMTSA therapist.',
        color: 'bg-purple-800',
        progress: 0,
        instructor: 'NMTSA Team',
        imageUrl: '/images/media/prog1.avif',
        isAssigned: false,
        createdAt: Timestamp.now()
      },
      {
        id: '2',
        title: 'Professional Development',
        description: 'NMTSA provides the opportunity for other therapy professionals to come to our clinic for a period of consultation, collaboration, and self-study.',
        color: 'bg-purple-800',
        progress: 0,
        instructor: 'NMTSA Team',
        imageUrl: '/images/media/prog2.avif',
        isAssigned: false,
        createdAt: Timestamp.now()
      },
      {
        id: '3',
        title: 'Community Education',
        description: 'Part of NMTSA\'s mission is to provide community education and training, related to positive behavioral and communication supports, for persons with autism and other neurologic impairments.',
        color: 'bg-purple-800',
        progress: 0,
        instructor: 'NMTSA Team',
        imageUrl: '/images/media/prog3.avif',
        isAssigned: false,
        createdAt: Timestamp.now()
      },
      {
        id: '4',
        title: 'Adapted Music Lessons',
        description: 'Adapted Lessons are specialized private music lessons for individuals with disabilities. Teachers are Neurologic Music therapists who integrate therapeutic supports into the lesson to optimize learning.',
        color: 'bg-purple-800',
        progress: 0,
        instructor: 'NMTSA Team',
        imageUrl: '/images/media/prog4.avif',
        isAssigned: false,
        createdAt: Timestamp.now()
      }
    ];

    // Insert each course
    for (const course of coursesData) {
      await setDoc(doc(db, 'courses', course.id), course);
      console.log(`Course ${course.id} inserted successfully`);
    }

    // Insert course materials
    const materialsData = {
      '1': [
        {
          id: '1-1',
          courseId: '1',
          title: 'Introduction to Neurologic Music Therapy',
          type: 'video',
          url: 'https://example.com/nmt-intro',
          duration: '15:30',
          order: 1,
          createdAt: Timestamp.now()
        },
        {
          id: '1-2',
          courseId: '1',
          title: 'Therapy Session Guidelines',
          type: 'pdf',
          url: 'https://example.com/therapy-guidelines.pdf',
          order: 2,
          createdAt: Timestamp.now()
        },
        {
          id: '1-3',
          courseId: '1',
          title: 'Client Assessment Forms',
          type: 'document',
          url: 'https://example.com/assessment.doc',
          order: 3,
          createdAt: Timestamp.now()
        }
      ],
      '2': [
        {
          id: '2-1',
          courseId: '2',
          title: 'Professional Collaboration Opportunities',
          type: 'text',
          content: `# Professional Development at NMTSA

NMTSA welcomes therapy professionals for consultation and collaboration.

## What We Offer:
- Clinical observation opportunities
- Consultation with experienced NMT therapists
- Self-study resources
- Collaborative learning environment

Join us to expand your therapeutic skills!`,
          order: 1,
          createdAt: Timestamp.now()
        },
        {
          id: '2-2',
          courseId: '2',
          title: 'Application Process',
          type: 'pdf',
          url: 'https://example.com/pd-application.pdf',
          order: 2,
          createdAt: Timestamp.now()
        }
      ],
      '3': [
        {
          id: '3-1',
          courseId: '3',
          title: 'Community Education Overview',
          type: 'video',
          url: 'https://example.com/community-edu',
          duration: '12:20',
          order: 1,
          createdAt: Timestamp.now()
        },
        {
          id: '3-2',
          courseId: '3',
          title: 'Training Programs Available',
          type: 'document',
          url: 'https://example.com/training-programs.doc',
          order: 2,
          createdAt: Timestamp.now()
        },
        {
          id: '3-3',
          courseId: '3',
          title: 'Positive Behavioral Supports Guide',
          type: 'pdf',
          url: 'https://example.com/behavioral-supports.pdf',
          order: 3,
          createdAt: Timestamp.now()
        }
      ],
      '4': [
        {
          id: '4-1',
          courseId: '4',
          title: 'What are Adapted Music Lessons?',
          type: 'video',
          url: 'https://example.com/adapted-lessons',
          duration: '10:45',
          order: 1,
          createdAt: Timestamp.now()
        },
        {
          id: '4-2',
          courseId: '4',
          title: 'Therapeutic Integration Techniques',
          type: 'text',
          content: `# Adapted Music Lessons

Specialized private music lessons designed for individuals with disabilities.

## Key Features:
- Neurologic Music Therapist instructors
- Therapeutic supports integrated into lessons
- Individualized learning approaches
- Focus on optimizing each student's potential

Music education meets therapeutic support!`,
          order: 2,
          createdAt: Timestamp.now()
        },
        {
          id: '4-3',
          courseId: '4',
          title: 'Lesson Registration Information',
          type: 'pdf',
          url: 'https://example.com/lesson-registration.pdf',
          order: 3,
          createdAt: Timestamp.now()
        }
      ]
    };

    // Insert all materials
    for (const [courseId, materials] of Object.entries(materialsData)) {
      for (const material of materials) {
        await setDoc(doc(db, 'courseMaterials', material.id), material);
        console.log(`Material ${material.id} for course ${courseId} inserted successfully`);
      }
    }

    console.log('All mock data inserted successfully!');
    return { success: true };
  } catch (error) {
    console.error('Error inserting mock data:', error);
    throw error;
  }
};

// Get all courses from Firestore
export const getCourses = async () => {
  try {
    const coursesRef = collection(db, 'courses');
    const snapshot = await getDocs(coursesRef);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting courses:', error);
    throw error;
  }
};

// Get course by ID
export const getCourseById = async (courseId) => {
  try {
    const docRef = doc(db, 'courses', courseId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      throw new Error('Course not found');
    }
  } catch (error) {
    console.error('Error getting course by ID:', error);
    throw error;
  }
};

// Get materials for a specific course
export const getCourseMaterials = async (courseId) => {
  try {
    const materialsRef = collection(db, 'courseMaterials');
    const q = query(materialsRef, where('courseId', '==', courseId));
    const snapshot = await getDocs(q);
    
    const materials = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // Sort by order
    return materials.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error('Error getting course materials:', error);
    throw error;
  }
};

// Create assignment (for admin/professional use)
export const createAssignment = async (assignmentData) => {
  try {
    const docRef = await addDoc(collection(db, 'assignments'), {
      ...assignmentData,
      createdAt: Timestamp.now()
    });
    console.log('Assignment created with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error creating assignment:', error);
    throw error;
  }
};

// Get assignments for a user
export const getUserAssignments = async (userId) => {
  try {
    const assignmentsRef = collection(db, 'assignments');
    const q = query(assignmentsRef, where('assignedTo', '==', userId));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting user assignments:', error);
    throw error;
  }
};