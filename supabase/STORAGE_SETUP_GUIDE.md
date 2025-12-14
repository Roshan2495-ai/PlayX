# Storage Setup - Quick Guide

## ⚠️ Important
**DO NOT run `storage_setup.sql` in SQL Editor!** Storage buckets must be created through the Supabase Dashboard UI.

---

## Step-by-Step Instructions

### 1️⃣ Create Profile Pictures Bucket

1. In Supabase Dashboard, click **Storage** (left sidebar)
2. Click **"New Bucket"** button (top right)
3. Fill in the form:
   ```
   Name: profile-pictures
   ✅ Public bucket (check this box)
   File size limit: 5242880
   Allowed MIME types: image/jpeg,image/png,image/webp
   ```
4. Click **"Create bucket"**

### 2️⃣ Create Photos Bucket

1. Click **"New Bucket"** button again
2. Fill in the form:
   ```
   Name: photos
   ✅ Public bucket (check this box)
   File size limit: 10485760
   Allowed MIME types: image/jpeg,image/png,image/webp
   ```
3. Click **"Create bucket"**

### 3️⃣ Verify

You should now see two buckets in your Storage page:
- ✅ `profile-pictures` (Public)
- ✅ `photos` (Public)

---

## ✅ Done!

That's all you need! Public buckets automatically have the right permissions for the app to work.

---

## What to Run in SQL Editor

**Only run this file:** `supabase/migrations/001_initial_schema.sql`

This creates:
- ✅ `users` table
- ✅ `photos` table
- ✅ Indexes
- ✅ RLS policies
- ✅ Triggers

**Do NOT run:** `storage_setup.sql` (it's just a guide)

---

## Next Steps

After creating storage buckets:

1. ✅ Storage buckets created (you just did this!)
2. ⏭️ Update `.env` file with Supabase credentials
3. ⏭️ Run `npm install`
4. ⏭️ Test the app

---

## Troubleshooting

**Q: I see "Failed to fetch" error in SQL Editor**  
A: Don't run `storage_setup.sql` - it's a guide, not SQL. Use Dashboard UI instead.

**Q: Where do I create buckets?**  
A: Storage (left sidebar) → New Bucket button

**Q: What if upload fails in the app?**  
A: Make sure both buckets are marked as "Public" (check the box when creating)
