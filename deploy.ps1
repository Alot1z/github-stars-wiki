# GitHub Stars Wiki Deployment Script (PowerShell)
# Deploys to GitHub Pages or any static host

param(
    [switch]$SkipBuild,
    [switch]$Force
)

Write-Host "🚀 GitHub Stars Wiki Deployment Script" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green

# Check if we're in a git repository
try {
    git rev-parse --git-dir | Out-Null
} catch {
    Write-Host "❌ Error: Not in a git repository. Initialize git first:" -ForegroundColor Red
    Write-Host "   git init" -ForegroundColor Yellow
    Write-Host "   git add ." -ForegroundColor Yellow
    Write-Host "   git commit -m 'Initial commit'" -ForegroundColor Yellow
    exit 1
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Blue
    npm install
}

# Build the project (unless skipped)
if (-not $SkipBuild) {
    Write-Host "🔨 Building project..." -ForegroundColor Blue
    npm run build
    
    # Check if build was successful
    if (-not (Test-Path "dist")) {
        Write-Host "❌ Error: Build failed. No 'dist' directory created." -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Build successful!" -ForegroundColor Green
}

# Deploy to GitHub Pages if remote exists
try {
    $remoteUrl = git remote get-url origin
    Write-Host "🌐 Deploying to GitHub Pages..." -ForegroundColor Blue
    
    # Check if gh-pages branch exists
    $ghPagesExists = git show-ref --verify --quiet refs/heads/gh-pages
    
    if (-not $ghPagesExists) {
        Write-Host "📝 Creating gh-pages branch..." -ForegroundColor Blue
        git checkout --orphan gh-pages
        git rm -rf .
        "# GitHub Stars Wiki" | Out-File -FilePath "README.md" -Encoding UTF8
        git add README.md
        git commit -m "Initialize gh-pages branch"
        git checkout main 2>$null
        if ($LASTEXITCODE -ne 0) { git checkout master }
    }
    
    # Copy dist contents to gh-pages branch
    git checkout gh-pages
    
    # Remove existing files (except .git)
    Get-ChildItem -Exclude ".git" | Remove-Item -Recurse -Force
    
    # Copy dist contents
    Copy-Item -Path "dist\*" -Destination "." -Recurse -Force
    
    # Create .nojekyll file
    "" | Out-File -FilePath ".nojekyll" -Encoding UTF8
    
    git add .
    git commit -m "Deploy GitHub Stars Wiki $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
    git push origin gh-pages
    
    # Return to main branch
    git checkout main 2>$null
    if ($LASTEXITCODE -ne 0) { git checkout master }
    
    # Extract GitHub username from remote URL
    $username = $remoteUrl -replace '.*github.com[:/](.*)\.git', '$1'
    $username = $username -replace '/.*', ''
    
    Write-Host "🎉 Successfully deployed to GitHub Pages!" -ForegroundColor Green
    Write-Host "📍 Your site is available at: https://$username.github.io/$(Split-Path -Leaf (Get-Location))" -ForegroundColor Cyan
    
} catch {
    Write-Host "📁 No GitHub remote found. Built files are in './dist' directory." -ForegroundColor Yellow
    Write-Host "💡 To deploy to GitHub Pages:" -ForegroundColor Cyan
    Write-Host "   1. Create a GitHub repository" -ForegroundColor White
    Write-Host "   2. git remote add origin https://github.com/username/repo.git" -ForegroundColor White
    Write-Host "   3. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "💡 To deploy to other static hosts, upload the contents of './dist'" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "✨ Deployment complete! Your GitHub Stars Wiki is ready to use." -ForegroundColor Green
Write-Host "📖 Don't forget to share your Personal Access Token with users!" -ForegroundColor Cyan