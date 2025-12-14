# 🧪 Photo Upload Testing Guide

## 📋 Current Status

✅ **Registration:** Working with email + password
✅ **Profile Picture Upload:** Working
✅ **Supabase Storage:** Buckets created with policies
⚠️ **Event Photo Upload:** Needs testing

---

## 🔍 How to Test Photo Upload

### **Step 1: Open Browser Console**

1. Open your app in browser: `http://localhost:8083` (or check terminal for correct port)
2. Press **F12** to open Developer Tools
3. Go to **Console** tab
4. Keep it open while testing

### **Step 2: Navigate to Upload Photo Screen**

1. Log in with your registered account
2. From the Home screen, click **"Upload Photo"** button
3. You should see the Upload Photo screen

### **Step 3: Select a Photo**

**Option A: Choose from Gallery**
- Click **"Choose from Gallery"** (🖼️ button)
- Select any image from your computer
- The image should appear in the preview

**Option B: Take Photo (Mobile/Camera)**
- Click **"Take Photo"** (📸 button)
- Allow camera permissions
- Take a photo
- The photo should appear in the preview

### **Step 4: Upload the Photo**

1. Click the yellow **"Upload Photo"** button
2. **Watch the browser console** for detailed logs
3. You should see these logs in order:

```
📸 Starting photo upload...
User ID: <your-user-id>
Image URI: <image-path>
User Name: <your-name>
🔐 Getting authenticated user...
✅ User authenticated: <auth-id>
🗜️ Compressing image...
✅ Image compressed: <compressed-uri>
☁️ Uploading to Supabase Storage...
📤 Starting file upload...
Bucket: photos
Path: <user-id>/photo_<timestamp>.jpg
File size: <size> bytes
File type: image/jpeg
✅ Upload successful: <storage-path>
📸 Public URL: https://xsvhgmkczgctursdjviu.supabase.co/storage/v1/object/public/photos/...
✅ Photo uploaded to: <url>
💾 Saving photo metadata to database...
✅ Photo metadata saved successfully!
Photo ID: <photo-id>
```

4. **Expected Result:**
   - ✅ Alert: "Success - Photo uploaded successfully!"
   - ✅ App navigates back to previous screen
   - ✅ No errors in console

---

## ❌ Common Errors & Solutions

### **Error 1: "Not authenticated"**
```
❌ Not authenticated
```
**Solution:** You're not logged in. Log out and log in again.

---

### **Error 2: Storage Policy Error**
```
❌ Upload error: new row violates row-level security policy
```
**Solution:** Storage policies are missing. Run this SQL in Supabase:

```sql
CREATE POLICY "Allow authenticated uploads to photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'photos');

CREATE POLICY "Public read access to photos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'photos');
```

---

### **Error 3: Database Insert Error**
```
❌ Database error: insert or update on table "photos" violates foreign key constraint
```
**Solution:** The `user_id` doesn't exist in the `users` table. Make sure you're passing the correct user ID.

---

### **Error 4: Bucket Not Found**
```
❌ Upload error: Bucket not found
```
**Solution:** The `photos` bucket doesn't exist. Create it in Supabase Storage.

---

### **Error 5: File Too Large**
```
❌ Upload error: Payload too large
```
**Solution:** The image is too big. The app should compress it automatically, but if this happens, try a smaller image.

---

## ✅ Verify Upload Succeeded

### **Check 1: Supabase Storage**
1. Go to **Supabase Dashboard** → **Storage** → **`photos`** bucket
2. You should see a folder with your user ID
3. Inside, you should see the uploaded photo file

### **Check 2: Supabase Database**
1. Go to **Supabase Dashboard** → **Table Editor** → **`photos`** table
2. You should see a new row with:
   - `user_id`: Your user ID
   - `photo_url`: The Supabase Storage URL
   - `user_name`: Your name
   - `visible`: false (default)

### **Check 3: App Gallery**
1. Navigate to **"My Photos"** screen in the app
2. You should see your uploaded photo
3. (Note: It might not show in the main gallery if `visible` is false)

---

## 🐛 Debugging Checklist

If photo upload is not working, check these in order:

- [ ] **Browser console is open** (F12)
- [ ] **User is logged in** (check AuthContext)
- [ ] **Supabase credentials are correct** (check `src/config/supabase.ts`)
- [ ] **`photos` bucket exists** in Supabase Storage
- [ ] **Storage policies are set** (should show 4 policies, not 0)
- [ ] **`photos` table exists** in Supabase Database
- [ ] **Image is selected** (preview shows the image)
- [ ] **No errors in console** before clicking Upload

---

## 📸 What to Share if It's Not Working

If photo upload still doesn't work, share:

1. **Screenshot of browser console** showing all logs and errors
2. **Screenshot of Supabase Storage** → `photos` bucket (to confirm it exists)
3. **Screenshot of Storage Policies** (should show 4 policies)
4. **The exact error message** from the alert or console

---

## 🎯 Expected Final State

After successful photo upload:

✅ **Storage:**
- File exists in `photos/<user-id>/photo_<timestamp>.jpg`
- File is publicly accessible via URL

✅ **Database:**
- Row exists in `photos` table
- `photo_url` points to the storage file
- `visible` is `false` (admin needs to approve)

✅ **App:**
- Success alert shown
- Photo appears in "My Photos" screen
- Photo does NOT appear in main gallery (until admin makes it visible)

---

## 🚀 Next Steps After Upload Works

Once photo upload is working:

1. **Test Photo Visibility Toggle** (admin feature)
2. **Test Photo Gallery** (view all visible photos)
3. **Test Real-time Updates** (photos appear instantly when made visible)
4. **Test on Mobile Device** (not just web browser)

---

**Good luck! 🎉**
