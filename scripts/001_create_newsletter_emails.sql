-- Create newsletter emails table
CREATE TABLE IF NOT EXISTS public.newsletter_emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster email lookups
CREATE INDEX IF NOT EXISTS idx_newsletter_emails_email ON public.newsletter_emails(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_emails_created_at ON public.newsletter_emails(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.newsletter_emails ENABLE ROW LEVEL SECURITY;

-- Create policies for RLS
-- Allow anyone to insert (for newsletter signup)
CREATE POLICY "Allow public newsletter signup" ON public.newsletter_emails
  FOR INSERT 
  WITH CHECK (true);

-- Only allow authenticated users to select (for admin dashboard)
CREATE POLICY "Allow authenticated users to view emails" ON public.newsletter_emails
  FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Only allow authenticated users to delete (for admin management)
CREATE POLICY "Allow authenticated users to delete emails" ON public.newsletter_emails
  FOR DELETE 
  USING (auth.role() = 'authenticated');
