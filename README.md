# PlayX - School Annual Fest Photo Sharing App

A complete React Native (Expo) mobile application for school annual fest photo sharing, built with Firebase backend.

## 🎯 Features

### For Parents
- ✅ Email/Password authentication
- ✅ Profile picture upload
- ✅ Upload photos from camera or gallery
- ✅ View personal photo gallery
- ✅ Select which photos to make visible

### For Admins
- ✅ Admin dashboard with statistics
- ✅ Select which photos appear on TV screen
- ✅ Full-screen TV presentation mode
- ✅ Real-time photo updates

## 📱 Tech Stack

- **Frontend**: React Native with Expo SDK 50
- **Navigation**: React Navigation v6
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Language**: TypeScript
- **State Management**: React Context API

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   cd "c:\Users\Admin\Desktop\project's folder\Mobile App\Playx"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   
   a. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   
   b. Enable Email/Password authentication:
      - Go to Authentication > Sign-in method
      - Enable Email/Password
   
   c. Create Firestore database:
      - Go to Firestore Database
      - Create database in production mode
   
   d. Set up Firebase Storage:
      - Go to Storage
      - Get started with default rules
   
   e. Get your Firebase configuration:
      - Go to Project Settings > General
      - Scroll to "Your apps"
      - Copy the Firebase configuration

4. **Configure environment variables**
   
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Firebase credentials:
   ```
   FIREBASE_API_KEY=your_api_key_here
   FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   FIREBASE_APP_ID=your_app_id
   ```

5. **Update Firebase Security Rules**

   **Firestore Rules** (Firestore Database > Rules):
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

   **Storage Rules** (Storage > Rules):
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

6. **Start the development server**
   ```bash
   npm start
   ```

7. **Run on your device**
   - Scan the QR code with Expo Go app (Android)
   - Scan the QR code with Camera app (iOS)

## 👑 Setting Up Admin User

After creating your first user account:

1. Go to Firebase Console > Firestore Database
2. Find the `users` collection
3. Open the user document you want to make admin
4. Edit the `role` field from `"user"` to `"admin"`
5. Logout and login again in the app

## 📂 Project Structure

```
Playx/
├── App.tsx                 # App entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── PhotoCard.tsx
│   │   ├── CheckboxOverlay.tsx
│   │   └── ...
│   ├── config/           # Configuration files
│   │   └── firebase.ts   # Firebase initialization
│   ├── context/          # React Context
│   │   └── AuthContext.tsx
│   ├── navigation/       # Navigation structure
│   │   ├── AppNavigator.tsx
│   │   ├── AuthStack.tsx
│   │   ├── MainStack.tsx
│   │   └── AdminStack.tsx
│   ├── screens/          # All app screens
│   │   ├── SplashScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── ProfileSetupScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── UploadPhotoScreen.tsx
│   │   ├── MyPhotosScreen.tsx
│   │   ├── SelectVisiblePhotosScreen.tsx
│   │   ├── ShowScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── AdminDashboardScreen.tsx
│   ├── services/         # Firebase services
│   │   ├── authService.ts
│   │   ├── photoService.ts
│   │   └── storageService.ts
│   ├── styles/           # Style constants
│   │   ├── colors.ts
│   │   ├── spacing.ts
│   │   └── typography.ts
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   └── utils/            # Utility functions
│       ├── validation.ts
│       └── imageHelpers.ts
└── ui design/            # UI design files (HTML previews)
```

## 🎨 Key Features Implementation

### Authentication Flow
1. User opens app → Splash screen
2. Not authenticated → Login/Register screens
3. After registration → Profile picture upload
4. Authenticated → Home screen (or Admin Dashboard if admin)

### Photo Upload Flow
1. User clicks "Upload Photo" on Home
2. Choose camera or gallery
3. Preview photo
4. Upload to Firebase Storage
5. Metadata saved to Firestore with `visible: false`

### Select Visible Photos (Admin)
1. Admin navigates to "Select Visible Photos"
2. Views all photos in 3-column grid
3. Selects photos with yellow checkboxes
4. Clicks "Show to People" button
5. Selected photos marked as `visible: true` in Firestore

### TV Show Screen
1. Displays only photos with `visible: true`
2. 4-column grid layout
3. Real-time updates via Firestore listener
4. Auto-refreshes when new photos are marked visible

## 🔧 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser

## 📝 Firebase Collections

### `users`
```typescript
{
  uid: string;
  name: string;
  email: string;
  profilePicURL: string;
  role: 'user' | 'admin';
  createdAt: Timestamp;
}
```

### `photos`
```typescript
{
  id: string;
  userId: string;
  photoURL: string;
  userName: string;
  userProfilePic: string;
  timestamp: Timestamp;
  visible: boolean;
}
```

## 🎯 Usage Guide

### For Parents
1. Register with email and password
2. Upload profile picture
3. Navigate to Home screen
4. Click "Upload Photo" to share fest moments
5. View your photos in "My Photos" tab
6. Use "Select Visible" to choose photos for display

### For Admins
1. Login with admin account
2. View dashboard with statistics
3. Click "Select Visible Photos"
4. Select photos to display on TV
5. Click "Show to People"
6. Navigate to "Show Gallery on TV" for presentation mode

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify `.env` file has correct credentials
- Check Firebase project is active
- Ensure Firestore and Storage are enabled

### Image Upload Fails
- Check Storage rules are configured
- Verify camera/gallery permissions granted
- Ensure internet connection is stable

### Admin Features Not Showing
- Verify user role is set to "admin" in Firestore
- Logout and login again after role change

## 📄 License

This project is created for educational purposes.

## 👥 Support

For issues or questions, please check the Firebase Console logs and ensure all setup steps are completed correctly.

---

**Built with ❤️ for School Annual Fest 2025**
