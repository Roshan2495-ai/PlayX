# PlayX - Supabase Migration Guide

Complete guide to migrate PlayX from Firebase to Supabase.

## 🎯 Overview

This guide covers the complete migration from Firebase to Supabase, including:
- Database migration (Firestore → PostgreSQL)
- Authentication (Firebase Auth → Supabase Auth)
- Storage (Firebase Storage → Supabase Storage)
- Real-time listeners (Firestore → Supabase Realtime)
- Security rules (Firebase Rules → RLS Policies)

---

## 📋 Prerequisites

- Supabase account (free tier available at [supabase.com](https://supabase.com))
- Node.js installed
- Expo CLI installed
- PlayX project code

---

## 🚀 Step-by-Step Migration

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create a new organization (if needed)
4. Click "New Project"
5. Fill in:
   - **Name**: PlayX
   - **Database Password**: (save this securely)
   - **Region**: Choose closest to your users
6. Click "Create new project"
7. Wait for project to be ready (~2 minutes)

### Step 2: Get Supabase Credentials

1. In your Supabase project dashboard
2. Go to **Settings** → **API**
3. Copy these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

### Step 3: Configure Environment Variables

1. In your PlayX project, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Supabase credentials:
   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_anon_key_here
   ```

### Step 4: Set Up Database

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy the entire contents of `supabase/migrations/001_initial_schema.sql`
4. Paste into the SQL editor
5. Click "Run" or press `Ctrl+Enter`
6. Verify success (should see "Success. No rows returned")

**What this does:**
- Creates `users` and `photos` tables
- Adds indexes for performance
- Sets up Row Level Security (RLS) policies
- Creates triggers for `updated_at` timestamps
- Enables realtime for photos table

### Step 5: Set Up Storage

1. In Supabase Dashboard, go to **Storage**
2. Click "Create a new bucket"

**Create Profile Pictures Bucket:**
- Name: `profile-pictures`
- Public bucket: ✅ Yes
- Click "Create bucket"

**Create Photos Bucket:**
- Name: `photos`
- Public bucket: ✅ Yes
- Click "Create bucket"

3. Go to **SQL Editor** again
4. Copy contents of `supabase/storage_setup.sql`
5. Paste and run to set up storage policies

### Step 6: Enable Email Authentication

1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Find "Email" provider
3. Make sure it's **enabled** (should be by default)
4. Configure email templates (optional):
   - Go to **Authentication** → **Email Templates**
   - Customize confirmation and recovery emails

### Step 7: Install Dependencies

```bash
# Remove old Firebase dependencies and install Supabase
npm install

# This will install:
# - @supabase/supabase-js
# - react-native-url-polyfill
# - All other required packages
```

### Step 8: Verify Installation

Run this command to check if Supabase is properly installed:
```bash
npm list @supabase/supabase-js
```

Should show: `@supabase/supabase-js@2.39.0` or similar

---

## 🔄 Code Changes Summary

All code has been updated to use Supabase. Here's what changed:

### Configuration
- ✅ `src/config/supabase.ts` - New Supabase client
- ❌ `src/config/firebase.ts` - Removed (no longer needed)

### Services
- ✅ `src/services/authService.ts` - Updated to use Supabase Auth
- ✅ `src/services/photoService.ts` - Updated to use PostgreSQL queries
- ✅ `src/services/storageService.ts` - Updated to use Supabase Storage

### Context
- ✅ `src/context/AuthContext.tsx` - Updated to use Supabase auth listener

### Dependencies
- ✅ `package.json` - Replaced Firebase with Supabase packages

---

## 🧪 Testing the Migration

### Test 1: User Registration

1. Start the app:
   ```bash
   npm start
   ```

2. Scan QR code with Expo Go
3. Click "Register"
4. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
5. Upload a profile picture
6. Verify:
   - User created in Supabase Auth
   - User profile in `users` table
   - Profile picture in `profile-pictures` bucket

### Test 2: Photo Upload

1. Login with test user
2. Click "Upload Photo"
3. Select or take a photo
4. Upload
5. Verify:
   - Photo appears in `photos` bucket
   - Photo metadata in `photos` table
   - `visible` is `false` by default

### Test 3: Admin Features

1. In Supabase Dashboard, go to **Table Editor**
2. Open `users` table
3. Find your test user
4. Edit the `role` field from `user` to `admin`
5. Logout and login again
6. Verify Admin Dashboard appears
7. Navigate to "Select Visible Photos"
8. Select some photos
9. Click "Show to People"
10. Verify `visible` field updated to `true` in database

### Test 4: Real-time Updates

1. Open "Show Gallery on TV" screen
2. In another device/browser, mark a photo as visible
3. Verify the Show screen updates automatically
4. Check the "LIVE" indicator is active

---

## 📊 Database Schema Reference

### users table
```sql
id              UUID PRIMARY KEY
auth_id         UUID (references auth.users)
name            TEXT
email           TEXT UNIQUE
profile_pic_url TEXT
role            TEXT ('user' or 'admin')
created_at      TIMESTAMPTZ
updated_at      TIMESTAMPTZ
```

### photos table
```sql
id               UUID PRIMARY KEY
user_id          UUID (references users)
photo_url        TEXT
user_name        TEXT
user_profile_pic TEXT
visible          BOOLEAN
created_at       TIMESTAMPTZ
updated_at       TIMESTAMPTZ
```

---

## 🔒 Security Features

### Row Level Security (RLS)

**Users Table:**
- ✅ Anyone can view all profiles
- ✅ Users can only update their own profile
- ✅ Users can only insert their own profile

**Photos Table:**
- ✅ Anyone authenticated can view photos
- ✅ Users can only insert their own photos
- ✅ Users can update their own photos
- ✅ Admins can update any photo
- ✅ Users can delete their own photos
- ✅ Admins can delete any photo

### Storage Policies

**Profile Pictures:**
- ✅ Users can upload to their own folder
- ✅ Anyone can view profile pictures
- ✅ Users can update/delete their own pictures

**Photos:**
- ✅ Users can upload to their own folder
- ✅ Anyone can view photos
- ✅ Users can update/delete their own photos
- ✅ Admins can delete any photo

---

## 🎯 Key Differences: Firebase vs Supabase

| Feature | Firebase | Supabase |
|---------|----------|----------|
| Database | Firestore (NoSQL) | PostgreSQL (SQL) |
| Queries | Collection queries | SQL queries with joins |
| Real-time | Firestore listeners | PostgreSQL + Realtime |
| Auth | Firebase Auth | Supabase Auth (Postgres-based) |
| Storage | Firebase Storage | Supabase Storage (S3-compatible) |
| Security | Security Rules | Row Level Security (RLS) |
| Pricing | Pay as you go | Generous free tier |
| Self-hosting | No | Yes (open source) |

---

## 🐛 Troubleshooting

### Issue: "Invalid API key"
**Solution:** Check your `.env` file has correct `SUPABASE_URL` and `SUPABASE_ANON_KEY`

### Issue: "relation does not exist"
**Solution:** Run the database migration SQL again in SQL Editor

### Issue: "new row violates row-level security policy"
**Solution:** Check RLS policies are set up correctly. Run storage_setup.sql

### Issue: "No storage bucket found"
**Solution:** Create `profile-pictures` and `photos` buckets in Storage

### Issue: Real-time not working
**Solution:** 
1. Check if realtime is enabled for photos table
2. Run: `ALTER PUBLICATION supabase_realtime ADD TABLE photos;`

### Issue: Photos not uploading
**Solution:**
1. Check storage buckets exist
2. Verify storage policies are set up
3. Check file size limits (5MB for profiles, 10MB for photos)

---

## 📈 Performance Tips

1. **Indexes**: Already created for common queries
2. **Pagination**: Implement for large photo lists
3. **Image Optimization**: Already using compression
4. **Caching**: Consider caching user profiles
5. **Connection Pooling**: Supabase handles this automatically

---

## 🔄 Data Migration (Optional)

If you have existing Firebase data to migrate:

### Export from Firebase

1. Go to Firebase Console
2. Firestore → Export/Import
3. Export to Cloud Storage
4. Download JSON files

### Transform Data

Create a script to transform Firestore JSON to PostgreSQL format:

```javascript
// Example transformation
const firestoreUsers = [/* exported data */];
const postgresUsers = firestoreUsers.map(user => ({
  auth_id: user.uid,
  name: user.name,
  email: user.email,
  profile_pic_url: user.profilePicURL,
  role: user.role,
  created_at: user.createdAt
}));
```

### Import to Supabase

1. Go to Supabase Dashboard → Table Editor
2. Select table
3. Click "Insert" → "Insert rows"
4. Or use SQL:
   ```sql
   INSERT INTO users (auth_id, name, email, ...)
   VALUES (...);
   ```

---

## ✅ Migration Checklist

- [ ] Supabase project created
- [ ] Environment variables configured
- [ ] Database schema migrated
- [ ] Storage buckets created
- [ ] Storage policies applied
- [ ] Dependencies installed
- [ ] User registration tested
- [ ] Photo upload tested
- [ ] Admin features tested
- [ ] Real-time updates tested
- [ ] Old Firebase config removed
- [ ] App tested on iOS
- [ ] App tested on Android

---

## 🎉 Success!

Your PlayX app is now running on Supabase! 

**Next Steps:**
1. Test thoroughly on both iOS and Android
2. Monitor Supabase Dashboard for usage
3. Set up backups (Supabase has automatic daily backups)
4. Consider upgrading to Pro plan for production use

---

## 📞 Support

- **Supabase Docs**: https://supabase.com/docs
- **Supabase Discord**: https://discord.supabase.com
- **GitHub Issues**: Report bugs in your repo

---

**Migration completed! 🚀**
