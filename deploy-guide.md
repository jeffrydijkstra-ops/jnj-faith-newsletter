# 🚀 Deploy Your Newsletter Website

## Option 1: Deploy to Vercel (Recommended - Free & Fast)

### Prerequisites
- GitHub account
- Vercel account (free)

### Steps
1. **Push to GitHub**:
   ```bash
   # Create new repository on GitHub
   # Upload your project files
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Add environment variables (see below)
   - Click "Deploy"

### Environment Variables for Vercel
```
NEXT_PUBLIC_SUPABASE_URL=https://kivclyzxrunsymbvcafc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtpdmNseXp4cnVuc3ltYnZjYWZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3MTk4NDYsImV4cCI6MjA3MTI5NTg0Nn0.jBmUXm-FbtOpXH2JQXPPpOXuXldRXVoKALOlZJuLG0Y
```

## Option 2: Deploy to Netlify (Alternative - Free)

### Steps
1. **Push to GitHub** (same as above)
2. **Go to [netlify.com](https://netlify.com)**
3. **Click "New site from Git"**
4. **Choose GitHub and your repository**
5. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. **Add environment variables** (same as above)
7. **Deploy site**

## Option 3: Deploy to Railway (Alternative - Free Tier)

### Steps
1. **Push to GitHub**
2. **Go to [railway.app](https://railway.app)**
3. **Click "New Project"**
4. **Choose "Deploy from GitHub repo"**
5. **Select your repository**
6. **Add environment variables**
7. **Deploy**

## Option 4: Local Development (Once Node.js is Installed)

### Install Node.js
1. Download from [nodejs.org](https://nodejs.org)
2. Install and restart terminal
3. Verify: `node --version` and `npm --version`

### Run Locally
```bash
npm install
npm run dev
```

Visit: http://localhost:3000

## Option 5: Use Online Code Editor

### CodeSandbox
1. Go to [codesandbox.io](https://codesandbox.io)
2. Click "Create New Sandbox"
3. Choose "Next.js"
4. Upload your project files
5. Add environment variables
6. Share the live URL

### StackBlitz
1. Go to [stackblitz.com](https://stackblitz.com)
2. Click "New Project"
3. Choose "Next.js"
4. Upload your files
5. Add environment variables

## 🎯 Quick Deploy Commands (Once CLI is Available)

### Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## 🔧 Environment Variables Setup

### For All Platforms
Create a `.env.local` file with:
```env
NEXT_PUBLIC_SUPABASE_URL=https://kivclyzxrunsymbvcafc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtpdmNseXp4cnVuc3ltYnZjYWZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3MTk4NDYsImV4cCI6MjA3MTI5NTg0Nn0.jBmUXm-FbtOpXH2JQXPPpOXuXldRXVoKALOlZJuLG0Y
```

## 📱 What You'll Get

✅ **Live website** accessible from anywhere  
✅ **Newsletter signup form** for book buyers  
✅ **Admin login** at `/login`  
✅ **Dashboard** at `/admin` to manage subscribers  
✅ **CSV export** functionality  

## 🆘 Need Help?

- **GitHub**: 5 minutes to upload code
- **Vercel**: 5 minutes to deploy
- **Total time**: About 10 minutes to get live!

Choose the option that works best for you. Vercel is usually the fastest and most reliable for Next.js projects. 