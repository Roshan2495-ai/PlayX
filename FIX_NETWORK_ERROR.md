# 🔴 URGENT: Fix "Network request failed" Error

## What's Wrong?
Your app shows **"Registration Failed - Network request failed"** because it cannot connect to Supabase.

The console error shows:
```
AuthRetryableFetchError
```

This means the app is trying to connect to Supabase but **failing**.

---

## ✅ Quick Fix (5 minutes)

### Step 1: Create Your .env File

1. **Copy** the `.env.example` file
2. **Rename** the copy to `.env` (remove `.example`)
3. You should now have:
   - `.env.example` (template - keep this)
   - `.env` (your actual config - edit this)

### Step 2: Get Your Supabase Credentials

1. Open your browser and go to: **https://supabase.com/dashboard**
2. **Log in** to your Supabase account
3. **Select your project** (or create a new one if you don't have one)
4. Click on the **Settings** icon (⚙️) in the left sidebar
5. Click on **API**
6. You'll see two important values:

   **Copy these:**
   - **Project URL** (looks like: `https://abcdefgh.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### Step 3: Update Your .env File

1. Open the `.env` file you created
2. Replace the placeholder values:

   **BEFORE:**
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_anon_key_here
   ```

   **AFTER (example - use YOUR values):**
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE2MTY0MDc2MDAsImV4cCI6MTkzMTk4MzYwMH0.example
   ```

   **⚠️ IMPORTANT:** 
   - Use `EXPO_PUBLIC_` prefix (not just `SUPABASE_`)
   - Replace with YOUR actual values from Step 2

3. **Save** the file

### Step 4: Restart Your App

1. **Stop** the running server:
   - Press `Ctrl + C` in the terminal running `npx expo start`

2. **Clear cache and restart**:
   ```bash
   npx expo start --clear
   ```

3. **Reload** your app on the phone/emulator

---

## ✅ How to Test

After restarting:

1. Open the app
2. Go to **Register**
3. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
4. Click **Continue to Profile Setup**
5. Upload a photo (or skip)
6. Click **Complete Registration**

**Expected Result:** 
- ✅ No "Network request failed" error
- ✅ Registration succeeds
- ✅ You're logged in!

---

## 🆘 Still Not Working?

### Check 1: Verify .env File Location
The `.env` file MUST be in the project root:
```
c:\Users\Admin\Desktop\projects\Mobile App\Playx\.env
```

### Check 2: Verify Supabase Email Auth is Enabled
1. Go to Supabase Dashboard
2. Click **Authentication** → **Providers**
3. Make sure **Email** is **enabled** (toggle should be ON)

### Check 3: Check Console for New Errors
After restarting, check the console. You should NOT see:
- ❌ `placeholder.supabase.co`
- ❌ `AuthRetryableFetchError`

If you still see these, the `.env` file is not being loaded correctly.

---

## 📝 Quick Checklist

- [ ] Created `.env` file (copied from `.env.example`)
- [ ] Added real Supabase URL (with `EXPO_PUBLIC_` prefix)
- [ ] Added real Supabase anon key (with `EXPO_PUBLIC_` prefix)
- [ ] Saved the `.env` file
- [ ] Stopped the dev server (Ctrl+C)
- [ ] Restarted with `npx expo start --clear`
- [ ] Reloaded the app

---

**Need help?** Share a screenshot of your Supabase API settings page (with the keys visible) and I can help you format them correctly!
