# 🚀 Quick Setup Guide for JNJ Faith Newsletter

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project name: `jnj-faith-newsletter`
5. Enter database password (save this!)
6. Choose region (closest to you)
7. Click "Create new project"

## Step 2: Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://abcdefghijklmnop.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## Step 3: Set Up Environment Variables

1. In your project folder, create a file called `.env.local`
2. Add this content (replace with your actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Set Up Database Table

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Copy and paste this SQL:

```sql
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
```

4. Click **Run** to execute the SQL

## Step 5: Create Admin User

1. Go to **Authentication** → **Users** in Supabase dashboard
2. Click **Add user**
3. Enter:
   - **Email**: `info@jnjfaith.com` (or your preferred email)
   - **Password**: Choose a secure password (save this!)
4. Click **Create user**

## Step 6: Test Your Setup

1. Install dependencies: `pnpm install`
2. Start development server: `pnpm dev`
3. Visit [http://localhost:3000](http://localhost:3000)
4. Test newsletter signup form
5. Go to `/signup` to create admin account (optional)
6. Go to `/login` to sign in with your admin credentials
7. Go to `/admin` to see your dashboard

## 🎯 What You'll Have

✅ **Newsletter Signup Page** - Beautiful form for book buyers  
✅ **Admin Dashboard** - View all subscriber emails  
✅ **CSV Export** - Download email list for marketing  
✅ **Secure Authentication** - Only you can access admin area  
✅ **Professional Design** - Ready for your book marketing  

## 🔧 Troubleshooting

**"Cannot connect to Supabase"**
- Check your `.env.local` file has correct values
- Verify Supabase project is active

**"Table doesn't exist"**
- Run the SQL script in Supabase SQL Editor
- Check table exists in **Table Editor**

**"Can't login"**
- Verify admin user exists in **Authentication** → **Users**
- Check password is correct

**"Styling not working"**
- Run `pnpm install` to install dependencies
- Check browser console for errors

## 📱 Next Steps

1. **Customize Design** - Update colors, logo, text
2. **Add Your Book Info** - Include book details on signup page
3. **Deploy to Vercel** - Make it live on the internet
4. **Start Marketing** - Share your newsletter signup page

## 🆘 Need Help?

- Check browser console for error messages
- Verify all environment variables are set
- Ensure Supabase project is active and running
- Check that database table was created successfully

Your newsletter website is now ready to collect emails from your book buyers! 🎉 