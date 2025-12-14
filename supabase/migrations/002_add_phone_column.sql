-- ============================================
-- Add Phone Column to Users Table
-- ============================================
-- Run this SQL in your Supabase SQL Editor
-- ============================================

-- Add phone column to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone TEXT;

-- Create index for phone lookups
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);

-- Update email constraint to be nullable (since we can use phone instead)
ALTER TABLE users ALTER COLUMN email DROP NOT NULL;

-- Add a check to ensure at least email or phone exists
ALTER TABLE users ADD CONSTRAINT email_or_phone_required 
  CHECK (email IS NOT NULL OR phone IS NOT NULL);

-- ============================================
-- VERIFICATION
-- ============================================

-- Check if column was added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'users' AND column_name = 'phone';

-- ============================================
-- DONE!
-- ============================================
-- Phone authentication is now supported
-- Users can register/login with phone numbers
-- ============================================
