# PlayX - Quick Start Guide

## 🚀 Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Email/Password authentication
3. Create Firestore database
4. Set up Firebase Storage
5. Copy your Firebase config

### 3. Set Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` with your Firebase credentials:
```
FIREBASE_API_KEY=your_api_key_here
FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

### 4. Update Firebase Rules

**Firestore Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    match /photos/{photoId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (request.auth.uid == resource.data.userId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow delete: if request.auth.uid == resource.data.userId || 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

**Storage Rules:**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /profile-pictures/{userId}/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    match /photos/{userId}/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

### 5. Run the App

```bash
npm start
```

Then:
- Press `a` for Android
- Press `i` for iOS
- Scan QR code with Expo Go app

## 👑 Create Admin User

1. Register a new user in the app
2. Go to Firebase Console > Firestore
3. Find the user in `users` collection
4. Change `role` from `"user"` to `"admin"`
5. Logout and login again

## ✅ Testing Checklist

- [ ] User can register with email/password
- [ ] User can upload profile picture
- [ ] User can upload photos from camera/gallery
- [ ] User can view their photos in "My Photos"
- [ ] User can select photos to make visible
- [ ] Admin can see all photos
- [ ] Admin can select visible photos
- [ ] Show screen displays only visible photos
- [ ] Show screen auto-refreshes

## 🎯 App Flow

### Parent Flow
1. Register → Upload Profile Pic → Home
2. Upload Photo → Preview → Upload
3. My Photos → Select Visible → Mark Photos
4. Photos appear on Show screen

### Admin Flow
1. Login → Admin Dashboard
2. Select Visible Photos → Choose Photos
3. Show to People → Update Firestore
4. Show Gallery on TV → Full-screen display

## 📱 Screens Overview

1. **SplashScreen** - App loading with PlayX logo
2. **LoginScreen** - Email/password login
3. **RegisterScreen** - New user registration
4. **ProfileSetupScreen** - Profile picture upload
5. **HomeScreen** - Main dashboard with upload button
6. **UploadPhotoScreen** - Camera/gallery picker
7. **MyPhotosScreen** - User's photo gallery
8. **SelectVisiblePhotosScreen** - Multi-select with yellow checkboxes
9. **ShowScreen** - TV presentation mode (4-column grid)
10. **ProfileScreen** - User profile management
11. **AdminDashboardScreen** - Admin control panel

## 🔥 Firebase Collections

### users
- uid, name, email, profilePicURL, role, createdAt

### photos
- id, userId, photoURL, userName, userProfilePic, timestamp, visible

## 🎨 Design System

- **Primary Color**: #FFC300 (Yellow)
- **Dark Background**: #1D1A13
- **Light Background**: #F7F7F7
- **Font**: Poppins (System fallback)

## 🐛 Common Issues

**"Cannot find module" errors:**
- Run `npm install` again
- Clear cache: `expo start -c`

**Firebase errors:**
- Check `.env` file exists and has correct values
- Verify Firebase rules are updated
- Ensure Firestore and Storage are enabled

**Image upload fails:**
- Grant camera/photo permissions
- Check Storage rules
- Verify internet connection

## 📞 Need Help?

1. Check Firebase Console logs
2. Review README.md for detailed setup
3. Verify all dependencies installed
4. Ensure Firebase project is configured correctly

---

**Ready to run!** Execute `npm start` to begin.
