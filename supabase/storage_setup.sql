-- ============================================
-- PlayX - Storage Setup Instructions
-- ============================================
-- ⚠️ DO NOT RUN THIS FILE IN SQL EDITOR
-- Storage buckets MUST be created via Dashboard UI
-- ============================================

STORAGE SETUP STEPS (Use Dashboard UI):
========================================

STEP 1: Create Profile Pictures Bucket
---------------------------------------
1. Go to: Storage (left sidebar)
2. Click: "New Bucket" button
3. Fill in:
   - Name: profile-pictures
   - ✅ Check "Public bucket"
   - File size limit: 5242880 (5MB)
   - Allowed MIME types: image/jpeg,image/png,image/webp
4. Click "Create bucket"

STEP 2: Create Photos Bucket
-----------------------------
1. Click: "New Bucket" button again
2. Fill in:
   - Name: photos
   - ✅ Check "Public bucket"
   - File size limit: 10485760 (10MB)
   - Allowed MIME types: image/jpeg,image/png,image/webp
3. Click "Create bucket"

STEP 3: Verify Buckets Created
-------------------------------
You should see two buckets in the Storage page:
- profile-pictures (Public)
- photos (Public)

That's it! No SQL needed for storage setup.
Public buckets automatically allow:
- Authenticated users to upload
- Anyone to read files
- Users to manage their own files

============================================
VERIFICATION (Optional - Run in SQL Editor)
============================================
*/

-- Check if buckets exist
SELECT id, name, public 
FROM storage.buckets 
WHERE name IN ('profile-pictures', 'photos');

-- Expected result: 2 rows showing both buckets with public = true

/*
============================================
TROUBLESHOOTING
============================================

Error: "Bucket not found"
→ Create buckets via Dashboard UI (steps above)

Error: "Failed to fetch"
→ This file is a guide, not SQL to run
→ Use Dashboard UI for storage setup

Error: Upload fails in app
→ Check buckets are marked as PUBLIC
→ Verify MIME types include: image/jpeg, image/png, image/webp

============================================
*/
