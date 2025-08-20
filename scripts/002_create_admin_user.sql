-- Create an admin user for accessing the dashboard
-- Note: This creates a user in the auth.users table
-- You'll need to sign up through the login form or create manually in Supabase dashboard

-- This script is for reference - the actual user creation should be done through:
-- 1. Supabase dashboard Auth section, or
-- 2. Using the sign-up form (if you create one), or  
-- 3. Using Supabase CLI

-- Updated admin credentials as requested
-- Example of what the admin user should look like:
-- Email: info@jnjfaith.com
-- Password: porsche180277

-- The RLS policies we created earlier will automatically allow authenticated users
-- to view and manage newsletter emails

-- To create this user manually in Supabase dashboard:
-- 1. Go to Authentication > Users
-- 2. Click "Add user"
-- 3. Enter email: info@jnjfaith.com
-- 4. Enter password: porsche180277
-- 5. Click "Create user"
