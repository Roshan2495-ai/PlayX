# ⚠️ IMPORTANT: Configure Your Supabase Credentials

## Current Issue
The app is trying to connect to `placeholder.supabase.co` which doesn't exist. You need to add your **real Supabase credentials**.

## How to Fix (2 minutes)

### Step 1: Get Your Supabase Credentials

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Click on **Settings** (⚙️ icon in sidebar)
4. Click on **API**
5. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### Step 2: Add Credentials to .env File

1. Open the `.env` file in your project root:
   ```
   c:\Users\Admin\Desktop\projects\Mobile App\Playx\.env
   ```

2. Add or update these lines:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Replace** `your-project.supabase.co` and `your-anon-key-here` with your actual values

### Step 3: Restart the Development Server

1. Stop the running servers (Ctrl+C in both terminals)
2. Restart:
   ```bash
   npm start
   npm run web
   ```

## Example .env File

```env
# Supabase Configuration
EXPO_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjQwNzYwMCwiZXhwIjoxOTMxOTgzNjAwfQ.example-key-here
```

## Verify It's Working

After restarting, check the browser console:
- ❌ **Before**: `Failed to load resource: placeholder.supabase.co`
- ✅ **After**: No placeholder errors, registration should work!

## Need Help Finding Your Credentials?

If you can't find your Supabase credentials:
1. Make sure you're logged into https://supabase.com
2. Create a new project if you don't have one
3. Follow Step 1 above to find the API settings

---

**Note**: The `.env` file is in `.gitignore` so your credentials won't be committed to git (this is good for security!).
