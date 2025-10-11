# Deploy Firestore Rules - CRITICAL STEP

## Why You're Seeing Profile Setup Every Time

The issue is that **Firestore security rules haven't been deployed**. This means:
- User profile data is NOT being saved to Firestore
- Every login attempts to read profile data, but finds nothing
- App thinks profile is incomplete and shows setup page again

## Quick Fix - Deploy Firestore Rules

### Option 1: Deploy via Firebase Console (Fastest - 2 minutes)

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project**: `education-platform-a93f0`
3. **Navigate to**: Firestore Database → Rules tab
4. **Copy and paste** the rules from `firestore.rules` file (see below)
5. **Click "Publish"**

### Rules to Copy (from firestore.rules):

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Helper function to check if user is authenticated
    function isSignedIn() {
      return request.auth != null;
    }

    // Helper function to check if user is admin
    function isAdmin() {
      return isSignedIn() &&
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Helper function to check if user is accessing their own data
    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }

    // Users collection rules
    match /users/{userId} {
      // Allow users to read their own profile
      allow read: if isOwner(userId) || isAdmin();

      // Allow users to create their own profile on signup
      allow create: if isSignedIn() &&
                       request.auth.uid == userId &&
                       request.resource.data.uid == userId;

      // Allow users to update their own profile
      // Allow admins to update any profile (for role management)
      allow update: if isOwner(userId) || isAdmin();

      // Only admins can delete users
      allow delete: if isAdmin();
    }

    // Admin collection for all users (read-only list for admins)
    match /users/{userId} {
      allow list: if isAdmin();
    }
  }
}
```

### Option 2: Deploy via Firebase CLI (If you have it installed)

```bash
# Login to Firebase
firebase login

# Deploy rules
firebase deploy --only firestore:rules
```

## After Deploying Rules

1. **Refresh your browser** (Ctrl + F5 or Cmd + Shift + R)
2. **Clear browser data** (optional but recommended):
   - Open DevTools (F12)
   - Go to Application tab → Storage → Clear site data
3. **Create a new account** or **login again**
4. **Fill in profile setup**
5. **Logout and login again** - You should go directly to Dashboard!

## How to Verify It's Working

### In Browser Console (F12):
After filling profile setup, you should see:
```
Saving profile for user: [user-id]
Profile saved successfully: [profile data]
Calling onComplete to redirect to dashboard
```

### In Firebase Console:
1. Go to Firestore Database → Data tab
2. You should see a `users` collection
3. Click on a user document
4. Verify `profileComplete: true` is set

## If You Still See Issues

1. **Check browser console** (F12) for errors
2. Look for "permission-denied" errors
3. Make sure you deployed the rules correctly
4. Try clearing browser cache and cookies

---

**IMPORTANT**: Without deploying these rules, your authentication will work but NO DATA will be saved to Firestore!
