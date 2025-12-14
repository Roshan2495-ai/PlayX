# PlayX - Supabase Testing Guide

## ✅ Setup Complete!

You've successfully:
- ✅ Created database tables (users, photos)
- ✅ Created storage buckets (profile-pictures, photos)
- ✅ Set up Row Level Security policies

---

## 🧪 Testing Steps

### 1. Install Dependencies

```bash
cd "c:\Users\Admin\Desktop\project's folder\Mobile App\Playx"
npm install
```

This will install:
- `@supabase/supabase-js` - Supabase client
- `react-native-url-polyfill` - Required for Supabase
- All other dependencies

### 2. Configure Environment

Make sure your `.env` file has:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
```

### 3. Start the App

```bash
npm start
```

Then scan QR code with Expo Go app.

---

## 🧪 Test Scenarios

### Test 1: User Registration ✅

1. Open app → Click "Register"
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123456
3. Upload profile picture
4. **Expected:** User created successfully

**Verify in Supabase:**
- Go to Authentication → Users (should see new user)
- Go to Table Editor → users (should see user profile)
- Go to Storage → profile-pictures (should see uploaded image)

### Test 2: Login ✅

1. Logout
2. Click "Login"
3. Enter email and password
4. **Expected:** Login successful, redirected to Home

### Test 3: Photo Upload ✅

1. On Home screen, click "Upload Photo"
2. Select or take a photo
3. Click "Upload Photo"
4. **Expected:** Photo uploaded successfully

**Verify in Supabase:**
- Go to Storage → photos (should see uploaded photo)
- Go to Table Editor → photos (should see photo record with visible = false)

### Test 4: Admin Features ✅

1. In Supabase Dashboard → Table Editor → users
2. Find your test user
3. Click to edit
4. Change `role` from `user` to `admin`
5. Save
6. In app: Logout and login again
7. **Expected:** Admin Dashboard appears instead of Home

### Test 5: Select Visible Photos ✅

1. As admin, click "Select Visible Photos"
2. Tap photos to select (yellow checkmark appears)
3. Click "Show to People →" button
4. **Expected:** Success message

**Verify in Supabase:**
- Go to Table Editor → photos
- Selected photos should have `visible = true`

### Test 6: TV Show Screen ✅

1. Navigate to "Show Gallery on TV"
2. **Expected:** Only visible photos displayed
3. In another browser/device, change photo visibility
4. **Expected:** Show screen updates automatically (real-time)

---

## 🐛 Common Issues & Solutions

### Issue: "Invalid API key"
**Solution:** 
- Check `.env` file exists
- Verify `SUPABASE_URL` and `SUPABASE_ANON_KEY` are correct
- Restart expo server (`npm start`)

### Issue: "relation does not exist"
**Solution:**
- Run `001_initial_schema.sql` again in SQL Editor
- Check for any SQL errors

### Issue: "Bucket not found"
**Solution:**
- Go to Storage → verify buckets exist
- Names must be exactly: `profile-pictures` and `photos`

### Issue: Upload fails
**Solution:**
- Check buckets are marked as "Public"
- Verify MIME types include: image/jpeg, image/png, image/webp
- Check file size limits (5MB for profiles, 10MB for photos)

### Issue: Real-time not working
**Solution:**
- In SQL Editor, run:
  ```sql
  ALTER PUBLICATION supabase_realtime ADD TABLE photos;
  ```

### Issue: "new row violates row-level security policy"
**Solution:**
- Check RLS policies are set up correctly
- Run `001_initial_schema.sql` again

---

## 📊 Monitoring

### Check Database Activity

In Supabase Dashboard:
- **Database** → Query Performance
- **Database** → Logs

### Check Storage Usage

- **Storage** → Usage
- See file count and total size

### Check Auth Users

- **Authentication** → Users
- See all registered users

---

## 🎯 Success Criteria

Your app is working correctly if:

- ✅ Users can register with email/password
- ✅ Profile pictures upload successfully
- ✅ Users can login/logout
- ✅ Photos upload to storage
- ✅ Photo metadata saves to database
- ✅ Admin can see all photos
- ✅ Admin can toggle photo visibility
- ✅ Show screen displays only visible photos
- ✅ Real-time updates work on Show screen

---

## 🚀 Next Steps

Once testing is complete:

1. **Production Setup:**
   - Use environment variables for production
   - Enable email confirmations in Auth settings
   - Set up custom domain (optional)
   - Configure SMTP for emails (optional)

2. **Performance:**
   - Monitor query performance
   - Add pagination for large photo lists
   - Optimize image sizes

3. **Security:**
   - Review RLS policies
   - Enable MFA for admin accounts
   - Set up rate limiting

4. **Deployment:**
   - Build production app: `expo build`
   - Deploy to App Store / Play Store
   - Set up CI/CD (optional)

---

## 📞 Need Help?

- **Supabase Docs:** https://supabase.com/docs
- **Supabase Discord:** https://discord.supabase.com
- **Check Logs:** Supabase Dashboard → Logs

---

**Happy Testing! 🎉**
