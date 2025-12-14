# Phone Authentication Migration - Testing Guide

## What Was Changed

I've successfully migrated your PlayX app from **email/password authentication** to **phone number + OTP authentication** to match your Supabase configuration.

## Key Changes Made

### 1. **Type Definitions** (`src/types/index.ts`)
- Updated `AuthCredentials` and `RegisterData` to support phone numbers
- Made email/password optional for backward compatibility
- Added `maxLength` property to `InputProps`

### 2. **Validation** (`src/utils/validation.ts`)
- Added `validatePhone()` function for phone number validation
- Updated `validateRegistration()` to support phone-based registration

### 3. **Auth Service** (`src/services/authService.ts`)
- Added `sendPhoneOtp()` - Sends OTP to phone number
- Added `verifyPhoneOtp()` - Verifies OTP and logs user in
- Added `upsertUserProfile()` - Creates/updates user profile after phone auth
- Kept existing `registerUser()` and `loginUser()` for email/password (with validation)

### 4. **Login Screen** (`src/screens/LoginScreen.tsx`)
- Converted to 2-step flow:
  - **Step 1**: Enter phone number → Get OTP
  - **Step 2**: Enter 6-digit OTP → Verify & Login
- Checks if user profile is complete after login
- Redirects to ProfileSetup if name is missing

### 5. **Register Screen** (`src/screens/RegisterScreen.tsx`)
- Converted to 2-step flow:
  - **Step 1**: Enter name + phone number → Get OTP
  - **Step 2**: Enter 6-digit OTP → Verify
- After verification, navigates to ProfileSetup for photo upload

### 6. **Profile Setup Screen** (`src/screens/ProfileSetupScreen.tsx`)
- Now uses `updateProfile()` from AuthContext
- Allows optional profile picture (user can skip)
- Completes registration by saving name and photo to database

### 7. **Auth Context** (`src/context/AuthContext.tsx`)
- Added `updateProfile()` method for completing user profiles

### 8. **App Navigator** (`src/navigation/AppNavigator.tsx`)
- Added check for incomplete profiles (`!user.name`)
- Shows ProfileSetup screen if user is authenticated but profile incomplete

### 9. **Input Component** (`src/components/Input.tsx`)
- Added support for `maxLength` prop (for OTP input)

## How to Test

### Prerequisites
1. **Supabase Phone Auth Setup**:
   - Go to your Supabase Dashboard → Authentication → Providers
   - Enable "Phone" provider
   - Configure your SMS provider (Twilio, MessageBird, etc.)
   - For testing, you can use Supabase's test phone numbers

2. **Environment Variables**:
   - Ensure your `.env` file has:
     ```
     EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
     EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     ```

### Testing Registration Flow

1. **Start the app**: The app should already be running (`npm run web`)

2. **Navigate to Register**:
   - Click "Register" from the login screen

3. **Step 1 - Enter Details**:
   - Enter your name (e.g., "John Doe")
   - Enter phone number with country code (e.g., "+919876543210")
   - Click "Get Verification Code"

4. **Step 2 - Verify OTP**:
   - Check your phone for the OTP (or use Supabase test OTP)
   - Enter the 6-digit code
   - Click "Verify & Create Account"

5. **Step 3 - Profile Setup**:
   - Upload a profile picture (or skip)
   - Click "Complete Registration"

6. **Success**: You should be logged in and see the main app

### Testing Login Flow

1. **Navigate to Login**:
   - Click "Sign In" from the register screen

2. **Step 1 - Enter Phone**:
   - Enter your registered phone number
   - Click "Get Verification Code"

3. **Step 2 - Verify OTP**:
   - Enter the 6-digit OTP
   - Click "Verify & Login"

4. **Success**: You should be logged in

## Phone Number Format

- **Required format**: `+[country_code][number]`
- **Examples**:
  - India: `+919876543210`
  - USA: `+11234567890`
  - UK: `+447123456789`

## Troubleshooting

### "Failed to send OTP"
- Check Supabase Dashboard → Authentication → Providers → Phone is enabled
- Verify SMS provider is configured
- Check Supabase logs for detailed error

### "Invalid OTP"
- OTP expires after a few minutes
- Request a new OTP if expired
- For testing, check Supabase Dashboard for test OTPs

### "Profile incomplete" loop
- This happens if the user's name is not saved
- Check the `users` table in Supabase to verify data

### Console Errors
- Open browser DevTools (F12) → Console tab
- Look for detailed error messages
- Common issues:
  - Supabase URL/Key not configured
  - Phone provider not enabled
  - Database permissions (RLS policies)

## Database Schema

Ensure your `users` table has these columns:
- `id` (uuid, primary key)
- `auth_id` (uuid, references auth.users)
- `name` (text)
- `email` (text, nullable)
- `profile_pic_url` (text, nullable)
- `role` (text, default: 'user')
- `created_at` (timestamp)

## Next Steps

1. **Test the flow** on web browser first
2. **Check Supabase logs** if you encounter errors
3. **Verify RLS policies** allow authenticated users to insert/update their profiles
4. Once working on web, test on mobile (iOS/Android)

## Reverting to Email/Password (if needed)

The old email/password functions still exist in `authService.ts`. To revert:
1. Restore old `LoginScreen.tsx` and `RegisterScreen.tsx` from git history
2. Update `ProfileSetupScreen.tsx` to use `register()` instead of `updateProfile()`

---

**Note**: The app is now fully configured for phone authentication. Make sure your Supabase project has phone auth enabled and properly configured before testing!
