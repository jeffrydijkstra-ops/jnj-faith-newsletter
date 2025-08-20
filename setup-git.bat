@echo off
echo 🚀 Setting up Git and pushing to GitHub...
echo.

REM Check if Git is available
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git not found. Please restart your terminal and try again.
    pause
    exit /b 1
)

echo ✅ Git is working!
echo.

REM Initialize Git repository
echo 📁 Initializing Git repository...
git init

REM Add all files
echo 📝 Adding all files to Git...
git add .

REM Make initial commit
echo 💾 Making initial commit...
git commit -m "Initial newsletter website setup"

echo.
echo ✅ Git repository initialized successfully!
echo.
echo 📋 Next steps:
echo 1. Go to https://github.com and create a new repository called 'jnj-faith-newsletter'
echo 2. Make it PUBLIC (required for free Vercel deployment)
echo 3. Copy the repository URL (looks like: https://github.com/yourusername/jnj-faith-newsletter)
echo 4. Run this command with your repository URL:
echo    git remote add origin YOUR_REPOSITORY_URL
echo 5. Then run: git push -u origin main
echo.
echo 🎯 After pushing to GitHub, deploy to Vercel:
echo 1. Go to https://vercel.com
echo 2. Sign up with GitHub
echo 3. Import your repository
echo 4. Add environment variables (see setup.md)
echo 5. Deploy!
echo.
pause 