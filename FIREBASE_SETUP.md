# Firebase Authentication & Database Setup Guide

## Overview
This document explains how to deploy Firestore security rules and verify your Firebase authentication integration is working correctly.

## Issues Fixed

### 1. **Firestore Database Connection**
- ✅ Created proper Firestore security rules
- ✅ Fixed user data storage on signup (email/password)
- ✅ Fixed user data storage on Google authentication
- ✅ Fixed displayName not being saved properly

### 2. **Authentication Flow**
- ✅ Email/Password signup now saves user data to Firestore
- ✅ Google authentication now saves user data to Firestore
- ✅ Login attempts now update user data in Firestore
- ✅ DisplayName is properly captured and stored

### 3. **Admin Panel**
- ✅ Created dedicated AdminPanel component with advanced features
- ✅ Added role management (Admin, Professional, Client)
- ✅ Added user search and filtering
- ✅ Added user statistics dashboard
- ✅ Only visible to users with 'admin' role

## Step 1: Deploy Firestore Security Rules

### Option A: Using Firebase CLI (Recommended)

1. **Install Firebase CLI** (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project** (if not already done):
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - When asked for Firestore rules file, use: `firestore.rules`
   - Press Enter to use default for Firestore indexes

4. **Deploy the Firestore rules**:
   ```bash
   firebase deploy --only firestore:rules
   ```

### Option B: Using Firebase Console (Manual)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Firestore Database** → **Rules** tab
4. Copy the contents of `firestore.rules` file
5. Paste into the rules editor
6. Click **Publish**

## Step 2: Verify Environment Variables

Make sure your `.env` file has all required Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id

# Admin credentials
VITE_ADMIN_EMAIL=admin@example.com
VITE_ADMIN_PASSWORD=your-admin-password
```

## Step 3: Test Authentication Flow

### Test 1: Email/Password Signup
1. Go to the signup page
2. Enter: Full Name, Email, Password
3. Click "Create Account"
4. **Expected Result**:
   - User should be created in Firebase Authentication
   - User data should be saved to Firestore `users` collection
   - User should be redirected to Profile Setup page

### Test 2: Google Authentication
1. Go to the login page
2. Click "Sign in with Google"
3. Select your Google account
4. **Expected Result**:
   - User should be authenticated
   - User data should be saved to Firestore `users` collection
   - User should be redirected to Profile Setup (if first time) or Dashboard

### Test 3: Profile Setup
1. After signing up, fill in the profile form:
   - Phone Number
   - Date of Birth
   - Address (optional)
   - City, State, Zip Code (optional)
2. Click "Complete Profile"
3. **Expected Result**:
   - Profile data should be saved to Firestore
   - User should be redirected to Dashboard
   - `profileComplete` field should be set to `true`

### Test 4: Admin Panel (Admin Users Only)
1. Create a user with the admin email specified in `.env`
2. Login with admin credentials
3. Navigate to "Admin Panel" in sidebar
4. **Expected Result**:
   - You should see all users listed
   - You can search and filter users
   - You can change user roles
   - Statistics should be displayed

## Step 4: Verify Firestore Data

1. Go to Firebase Console → Firestore Database
2. Check the `users` collection
3. Each user document should have:
   ```javascript
   {
     uid: "user-id",
     email: "user@example.com",
     displayName: "User Name",
     photoURL: "url-or-null",
     role: "admin" | "professional" | "client",
     profileComplete: true/false,
     createdAt: "ISO-timestamp",
     updatedAt: "ISO-timestamp",
     // Profile fields (if completed):
     phone: "hashed-value",
     dateOfBirth: "hashed-value",
     address: "address",
     city: "city",
     state: "state",
     zipCode: "zipcode"
   }
   ```

## Firestore Security Rules Explanation

The deployed rules provide:

1. **User Profile Access**:
   - Users can read their own profile
   - Admins can read any profile

2. **User Creation**:
   - Authenticated users can create their own profile
   - The user's UID must match the authenticated user's UID

3. **User Updates**:
   - Users can update their own profile
   - Admins can update any profile (for role management)

4. **User Deletion**:
   - Only admins can delete user profiles

5. **Admin List Access**:
   - Only admins can list all users (for admin panel)

## Troubleshooting

### Problem: "Permission Denied" errors in console

**Solution**: Make sure you've deployed the Firestore rules using the steps above.

### Problem: User data not saving to Firestore

**Solution**:
1. Check browser console for errors
2. Verify Firestore rules are deployed
3. Check that environment variables are correctly set
4. Ensure user is authenticated before attempting to save data

### Problem: displayName is null or undefined

**Solution**: This has been fixed in the updated code. The displayName is now:
1. Passed explicitly in `additionalData` parameter
2. Refreshed after `updateProfile()` call
3. Properly prioritized in `saveUserToFirestore()` function

### Problem: Admin panel not visible

**Solution**:
1. Ensure your user's email matches the `VITE_ADMIN_EMAIL` in `.env`
2. Check that the user's role in Firestore is set to 'admin'
3. Try logging out and logging back in

## Files Modified

1. **`firestore.rules`** (NEW) - Firestore security rules
2. **`src/firebaseConfig.js`** - Updated `saveUserToFirestore()` function
3. **`src/components/AuthPage.tsx`** - Fixed signup flow to save displayName
4. **`src/components/AdminPanel.tsx`** (NEW) - Full-featured admin panel
5. **`src/components/Dashboard.tsx`** - Added AdminPanel routing
6. **`src/components/Sidebar.tsx`** - Added Admin Panel menu item

## Next Steps

1. Deploy Firestore rules using Firebase CLI or Console
2. Test the complete authentication flow
3. Create your first admin user
4. Manage user roles through the Admin Panel

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify all environment variables are set
3. Ensure Firestore rules are deployed
4. Check Firebase Console for any quota or billing issues
