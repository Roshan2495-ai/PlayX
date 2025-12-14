# Set Admin User

To set a user as admin in Supabase:

1. **Go to Supabase Dashboard**: https://supabase.com/dashboard
2. **Select your project**: Playx
3. **Go to Table Editor** → Select `users` table
4. **Find the user** you want to make admin (search by email)
5. **Edit the row** and change `role` from `user` to `admin`
6. **Save**

## Or use SQL Editor:

```sql
-- Replace 'your-email@example.com' with the actual email
UPDATE users 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

## Quick Steps:
1. Register a new account in the app (e.g., admin@playx.com)
2. Go to Supabase → Table Editor → users table
3. Find that user and change role to 'admin'
4. Refresh the app - you'll now have admin access!

## Admin Features:
- Can see all photos (visible and hidden)
- Can mark photos as visible/hidden
- Can manage which photos appear on the Show screen
