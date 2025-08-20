# JNJ Faith Newsletter Website

A professional newsletter signup website for book buyers to subscribe to your newsletter, with an admin dashboard to manage subscribers and export email lists.

## Features

- ✨ Beautiful, responsive newsletter signup form
- 🔐 Secure admin login system
- 📊 Admin dashboard with subscriber statistics
- 📧 Email list management with CSV export
- 🎨 Modern, professional design
- 🔒 Row Level Security (RLS) for data protection

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Vercel-ready

## Quick Setup

### 1. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy from env.template
cp env.template .env.local
```

Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 2. Supabase Setup

1. **Create a new Supabase project** at [supabase.com](https://supabase.com)
2. **Get your credentials** from Project Settings > API
3. **Run the SQL scripts** in the `scripts/` folder:

```sql
-- Run these in your Supabase SQL editor:

-- 1. Create newsletter emails table
-- Copy and paste the contents of scripts/001_create_newsletter_emails.sql

-- 2. Create admin user
-- Go to Authentication > Users in Supabase dashboard
-- Click "Add user"
-- Email: info@jnjfaith.com (or your preferred email)
-- Password: Choose a secure password
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Start Development Server

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your website.

## Admin Access

- **Login URL**: `/login`
- **Dashboard URL**: `/admin` (redirects to login if not authenticated)
- **Default Admin Email**: Use the email you created in Supabase
- **Password**: The password you set when creating the user

## Database Schema

The `newsletter_emails` table stores:
- `id`: Unique identifier (UUID)
- `email`: Subscriber email address (unique)
- `created_at`: Subscription timestamp
- `updated_at`: Last update timestamp

## Security Features

- **Row Level Security (RLS)** enabled on all tables
- **Public insert** allowed for newsletter signups
- **Authenticated users only** can view and manage emails
- **Secure authentication** via Supabase Auth

## File Structure

```
├── app/
│   ├── admin/          # Admin dashboard
│   ├── api/newsletter/ # Newsletter signup API
│   ├── login/          # Admin login page
│   └── page.tsx        # Main newsletter signup page
├── components/          # React components
├── lib/
│   └── supabase/       # Supabase client configuration
├── scripts/            # SQL setup scripts
└── public/             # Static assets
```

## Customization

### Styling
- Modify `tailwind.config.js` for theme changes
- Update colors in `app/globals.css`
- Customize components in `components/ui/`

### Content
- Update logo: Replace `/public/jnj-faith-logo.png`
- Modify text: Edit components in `components/` folder
- Change branding: Update colors and fonts in CSS

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
- Ensure environment variables are set
- Build command: `pnpm build`
- Start command: `pnpm start`

## Troubleshooting

### Common Issues

1. **"Cannot find module" errors**
   - Run `pnpm install` to install dependencies

2. **Supabase connection errors**
   - Verify environment variables are correct
   - Check Supabase project is active

3. **Authentication issues**
   - Ensure admin user exists in Supabase
   - Check RLS policies are correctly set

4. **Styling not loading**
   - Verify Tailwind CSS is properly configured
   - Check PostCSS configuration

### Support

If you encounter issues:
1. Check the browser console for errors
2. Verify Supabase dashboard for database issues
3. Ensure all environment variables are set correctly

## License

This project is for your personal use. Feel free to modify and customize as needed. 