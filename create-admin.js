// Run this script ONCE to create admin account
// Usage: node create-admin.js 

import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Load environment variables from .env file
// Make sure you have a .env file with all required variables
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Validate that all required environment variables are present
if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error('❌ ERROR: Missing required environment variables.');
  console.error('Please create a .env file with your Firebase configuration.');
  process.exit(1);
}

// Admin credentials from environment variables
const ADMIN_EMAIL = process.env.VITE_ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.VITE_ADMIN_PASSWORD;
const ADMIN_NAME = "Admin";

// Validate admin credentials
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('❌ ERROR: Missing VITE_ADMIN_EMAIL or VITE_ADMIN_PASSWORD in .env file');
  process.exit(1);
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Hash function for sensitive data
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
    return data;
  }
};

async function createAdminAccount() {
  try {
    console.log('Creating admin account...');
    console.log('Email:', ADMIN_EMAIL);

    // Step 1: Create authentication account
    const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
    const user = userCredential.user;
    console.log('✓ Authentication account created, UID:', user.uid);

    // Step 2: Update display name
    await updateProfile(user, {
      displayName: ADMIN_NAME
    });
    console.log('✓ Display name set to:', ADMIN_NAME);

    // Step 3: Create Firestore user document with admin role
    const userRef = doc(db, 'users', user.uid);

    // Hash sample data (you can change these later)
    const hashedPhone = await hashData('1234567890');
    const hashedDOB = await hashData('1990-01-01');

    const userData = {
      uid: user.uid,
      email: ADMIN_EMAIL,
      displayName: ADMIN_NAME,
      photoURL: null,
      role: 'admin', // ← Admin role
      profileComplete: true, // ← Mark profile as complete
      phone: hashedPhone,
      dateOfBirth: hashedDOB,
      address: 'NMTSA Campus',
      city: 'City',
      state: 'State',
      zipCode: '00000',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await setDoc(userRef, userData);
    console.log('✓ Firestore user document created with admin role');

    console.log('\n✅ SUCCESS! Admin account created:');
    console.log('   Email:', ADMIN_EMAIL);
    console.log('   Password:', ADMIN_PASSWORD);
    console.log('   UID:', user.uid);
    console.log('   Role: admin');
    console.log('   Profile Complete: true');
    console.log('\nYou can now login with these credentials!');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ ERROR creating admin account:', error.message);
    if (error.code === 'auth/email-already-in-use') {
      console.log('\n⚠️  Account already exists with this email.');
      console.log('   You can either:');
      console.log('   1. Use Firebase Console to manually set role="admin" in Firestore');
      console.log('   2. Delete the existing account and run this script again');
    }
    process.exit(1);
  }
}

// Run the script
createAdminAccount();
