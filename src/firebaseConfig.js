// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcaIc3yjnYzeHajXHCAvXMMwOc9eSe9-c",
  authDomain: "education-platform-a93f0.firebaseapp.com",
  projectId: "education-platform-a93f0",
  storageBucket: "education-platform-a93f0.firebasestorage.app",
  messagingSenderId: "706612371803",
  appId: "1:706612371803:web:2a3b25c3c865eeaa583a7e",
  measurementId: "G-2JYSCM9JYD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);