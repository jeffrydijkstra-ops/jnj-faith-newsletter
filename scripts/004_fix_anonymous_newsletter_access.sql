-- Fix RLS policies to allow anonymous newsletter signups
-- Drop existing policies that require authentication
DROP POLICY IF EXISTS "Allow anonymous newsletter signup" ON newsletter_emails;
DROP POLICY IF EXISTS "Allow authenticated users to read newsletter emails" ON newsletter_emails;

-- Create policy that allows anyone to insert newsletter emails (anonymous signup)
CREATE POLICY "Allow public newsletter signup" 
ON newsletter_emails 
FOR INSERT 
WITH CHECK (true);

-- Create policy that only allows authenticated users to read newsletter emails (admin access)
CREATE POLICY "Allow authenticated users to read newsletter emails" 
ON newsletter_emails 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

-- Create policy that only allows authenticated users to delete newsletter emails (admin access)
CREATE POLICY "Allow authenticated users to delete newsletter emails" 
ON newsletter_emails 
FOR DELETE 
USING (auth.uid() IS NOT NULL);
