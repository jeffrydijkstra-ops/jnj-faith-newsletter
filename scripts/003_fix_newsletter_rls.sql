-- Fix RLS policy for newsletter signups to allow anonymous users
-- Drop existing policies
DROP POLICY IF EXISTS "Allow public newsletter signup" ON public.newsletter_emails;
DROP POLICY IF EXISTS "Allow authenticated users to view emails" ON public.newsletter_emails;
DROP POLICY IF EXISTS "Allow authenticated users to delete emails" ON public.newsletter_emails;

-- Create new policies that properly handle anonymous and authenticated users
-- Allow anonymous users to insert (for newsletter signup)
CREATE POLICY "Allow anonymous newsletter signup" ON public.newsletter_emails
  FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to insert as well (just in case)
CREATE POLICY "Allow authenticated newsletter signup" ON public.newsletter_emails
  FOR INSERT 
  TO authenticated
  WITH CHECK (true);

-- Only allow authenticated users to select (for admin dashboard)
CREATE POLICY "Allow authenticated users to view emails" ON public.newsletter_emails
  FOR SELECT 
  TO authenticated
  USING (true);

-- Only allow authenticated users to delete (for admin management)
CREATE POLICY "Allow authenticated users to delete emails" ON public.newsletter_emails
  FOR DELETE 
  TO authenticated
  USING (true);
