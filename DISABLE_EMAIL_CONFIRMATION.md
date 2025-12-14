# Fix Slow Registration - Disable Email Confirmation

## The Problem
Registration is slow because Supabase requires email confirmation by default. Users register but can't login immediately because they need to verify their email first.

## Quick Fix (2 minutes)

### Step 1: Disable Email Confirmation in Supabase

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project: **PlayX**
3. Go to **Authentication** → **Providers** (in the left sidebar)
4. Scroll down to **Email** section
5. Find **Confirm email** toggle
6. **Turn it OFF** (disable it)
7. Click **Save**

### Step 2: Clear Your Browser Storage (Important!)

Since you may have pending registrations, clear the storage:

1. Open your browser console (F12)
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Under **Local Storage** → `http://localhost:8081`
4. Click **Clear All**
5. Refresh the page

### Step 3: Test Registration

Now try registering a new user:
1. Fill in name, email, password
2. Click "Create Account"
3. You should be logged in immediately! ✅

## Alternative: Use Email Confirmation

If you want to keep email confirmation (for production):

1. Keep it enabled in Supabase
2. Set up an email template in Supabase
3. Configure a proper email redirect URL
4. Users will need to check their email and click the confirmation link

For development/testing, it's recommended to **disable** email confirmation.

## Verify It's Working

After disabling email confirmation:
- Registration should complete in ~1-2 seconds
- User should see the home screen immediately
- No "Check Your Email" message
- Console logs should show: ✅ Session exists: true

---

**Current Status**: Email confirmation is likely ENABLED (causing slow registration)
**Recommended**: DISABLE it for faster development
