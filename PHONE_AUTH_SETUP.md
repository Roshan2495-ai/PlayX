# Phone Authentication Setup Guide

## Overview
Your PlayX app now uses **phone number + password authentication** (NO OTP/SMS required). Users register and login using their phone numbers just like email, but no verification codes are sent.

## ⚠️ IMPORTANT: No OTP/SMS
**This implementation does NOT send SMS codes!**
- Users register with: Phone + Password
- Users login with: Phone + Password
- No text messages are sent
- No OTP verification needed
- Works exactly like email/password, but uses phone numbers instead

## ✅ Changes Made

### 1. **UI Updated**
- [RegisterScreen.tsx](src/screens/RegisterScreen.tsx) - Now uses phone input instead of email
- [LoginScreen.tsx](src/screens/LoginScreen.tsx) - Now uses phone input instead of email
- Phone icon (📱) replaces email icon (✉️)
- Keyboard type changed to `phone-pad` for better UX

### 2. **Backend Logic Updated**
- [authService.ts](src/services/authService.ts) - Handles phone authentication
  - Phone numbers are converted to pseudo-emails (e.g., `+1234567890` → `1234567890@playx.app`)
  - This allows using Supabase's email/password auth with phone numbers
  - Both phone and email registration/login are supported

### 3. **Database Schema**
- Migration file created: [002_add_phone_column.sql](supabase/migrations/002_add_phone_column.sql)
- Adds `phone` column to users table
- Makes email optional (nullable)
- Ensures at least email OR phone exists

## 🚀 Setup Instructions

### Step 1: Update Supabase Database

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your **PlayX** project
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste the contents of `supabase/migrations/002_add_phone_column.sql`
6. Click **Run** (or press Ctrl+Enter)
7. Verify success - you should see: "Success. No rows returned"

### Step 2: Disable Email Confirmation (Important!)

Since we're using phone as pseudo-email, we need to disable email confirmation:

1. In Supabase Dashboard → **Authentication** → **Providers**
2. Find **Email** section
3. Turn **OFF** the "Confirm email" toggle
4. Click **Save**

### Step 3: Test Registration

1. Refresh your app (F5)
2. Click "Create Account"
3. Enter:
   - Name: "Test User"
   - Phone: "+1234567890" (must start with `+` and country code)
   - Password: "test123"
4. Click "Create Account"
5. You should be logged in immediately! ✅

### Step 4: Test Login

1. Logout
2. Enter the same phone and password
3. Click "Sign In"
4. You should be logged back in! ✅

## 📱 Phone Number Format

**Required format:** `+[country code][number]`

Examples:
- ✅ `+1234567890` (US)
- ✅ `+441234567890` (UK)
- ✅ `+919876543210` (India)
- ❌ `1234567890` (missing +)
- ❌ `+1-234-567-890` (has dashes - will be stripped)

The validation automatically removes spaces and dashes, but requires the `+` prefix.

## 🔧 Technical Details

### How Phone Auth Works

1. **Registration:**
   - User enters: `+1234567890`
   - Converted to: `1234567890@playx.app`
   - Stored in Supabase auth with this email
   - Original phone stored in users table `phone` column

2. **Login:**
   - User enters: `+1234567890`
   - Converted to: `1234567890@playx.app`
   - Supabase authenticates with this email
   - User profile retrieved from database

3. **Why pseudo-email?**
   - Supabase requires email for password authentication
   - We convert phone to a fake email to use existing auth system
   - Real phone number is stored separately in the database
   - This approach avoids complex SMS OTP setup for now

### Database Schema

```sql
users table:
- id (UUID)
- auth_id (UUID) - links to Supabase auth
- name (TEXT)
- email (TEXT) - nullable, can be pseudo-email
- phone (TEXT) - the actual phone number
- profile_pic_url (TEXT)
- role (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## 🐛 Troubleshooting

### Issue: "Invalid email"
**Solution:** Make sure phone starts with `+` and country code

### Issue: "User already exists"
**Solution:** This phone is already registered. Try logging in instead.

### Issue: "Registration taking too long"
**Solution:** Check that email confirmation is disabled in Supabase settings

### Issue: Can't login after registration
**Solution:** 
1. Check browser console for errors
2. Verify the migration was run successfully
3. Try clearing browser storage and re-registering

## 🔮 Future Enhancements

If you want real SMS OTP authentication (more advanced):
1. Enable Phone provider in Supabase
2. Set up Twilio integration
3. Use `sendPhoneOtp()` and `verifyPhoneOtp()` functions (already in authService.ts)
4. Update UI to show OTP input screen

For now, the current implementation works great for development and testing!

## ✅ Verification Checklist

- [ ] Migration `002_add_phone_column.sql` executed in Supabase
- [ ] Email confirmation disabled in Supabase
- [ ] App refreshed (F5)
- [ ] Test user registered with phone number
- [ ] Test user can login with phone number
- [ ] Check console logs show: "📱 Using phone authentication"

---

**Status:** Phone authentication is ready to use! 🎉
