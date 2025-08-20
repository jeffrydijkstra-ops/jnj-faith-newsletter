# Git Setup and Push Script for JNJ Faith Newsletter
# Run this after restarting PowerShell

Write-Host "🚀 Setting up Git and pushing to GitHub..." -ForegroundColor Green

# Check if Git is available
try {
    $gitVersion = git --version
    Write-Host "✅ Git is working: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git not found. Please restart PowerShell and try again." -ForegroundColor Red
    exit 1
}

# Initialize Git repository
Write-Host "📁 Initializing Git repository..." -ForegroundColor Yellow
git init

# Add all files
Write-Host "📝 Adding all files to Git..." -ForegroundColor Yellow
git add .

# Make initial commit
Write-Host "💾 Making initial commit..." -ForegroundColor Yellow
git commit -m "Initial newsletter website setup"

Write-Host "✅ Git repository initialized successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to https://github.com and create a new repository called 'jnj-faith-newsletter'" -ForegroundColor White
Write-Host "2. Make it PUBLIC (required for free Vercel deployment)" -ForegroundColor White
Write-Host "3. Copy the repository URL (looks like: https://github.com/yourusername/jnj-faith-newsletter)" -ForegroundColor White
Write-Host "4. Run this command with your repository URL:" -ForegroundColor White
Write-Host "   git remote add origin YOUR_REPOSITORY_URL" -ForegroundColor Yellow
Write-Host "5. Then run: git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "🎯 After pushing to GitHub, deploy to Vercel:" -ForegroundColor Cyan
Write-Host "1. Go to https://vercel.com" -ForegroundColor White
Write-Host "2. Sign up with GitHub" -ForegroundColor White
Write-Host "3. Import your repository" -ForegroundColor White
Write-Host "4. Add environment variables (see setup.md)" -ForegroundColor White
Write-Host "5. Deploy!" -ForegroundColor White 