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

// Helper function to save user to Firestore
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

    // Only create if user doesn't exist
    if (!userSnap.exists()) {
      const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email?.split('@')[0] || 'User',
        photoURL: user.photoURL || null,
        role: user.email === ADMIN_CREDENTIALS.email ? 'admin' : 'student',
        createdAt: new Date().toISOString(),
        ...additionalData
      };

      try {
        await setDoc(userRef, userData);
        console.log('User saved to Firestore:', userData);
      } catch (error) {
        console.warn('Firestore write permission denied. User data will not be persisted to Firestore.', error);
        // Don't throw - allow authentication to continue without Firestore
      }
    } else {
      console.log('User already exists in Firestore');
    }
  } catch (error) {
    console.error('Firestore operation failed:', error);
    // Don't throw - allow authentication to continue
  }
};