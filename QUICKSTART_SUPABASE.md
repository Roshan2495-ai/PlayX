# Quick Start - Supabase Version

## ✅ Setup Complete!

You've already done:
- ✅ Database created (users, photos tables)
- ✅ Storage buckets created (profile-pictures, photos)

## 🚀 Next: Install & Test

### 1. Install Dependencies

```bash
npm install
```

### 2. Update .env File

Make sure your `.env` has:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
```

Get these from: Supabase Dashboard → Settings → API

### 3. Start App

```bash
npm start
```

Scan QR code with Expo Go app.

### 4. Test Registration

1. Click "Register"
2. Enter name, email, password
3. Upload profile picture
4. Should create account successfully

### 5. Test Photo Upload

1. Click "Upload Photo"
2. Select/take photo
3. Upload
4. Should save to database

### 6. Make Admin User

1. Go to Supabase → Table Editor → users
2. Find your user
3. Change `role` to `admin`
4. Logout and login again
5. Should see Admin Dashboard

## 🎯 That's It!

Your app is now running on Supabase!

For detailed testing: See `TESTING_GUIDE.md`
For troubleshooting: See `SUPABASE_MIGRATION.md`
