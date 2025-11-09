#!/bin/bash

# GitHub Stars Wiki Deployment Script
# Deploys to GitHub Pages or any static host

set -e

echo "🚀 GitHub Stars Wiki Deployment Script"
echo "===================================="

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "❌ Error: Not in a git repository. Initialize git first:"
    echo "   git init"
    echo "   git add ."
    echo "   git commit -m 'Initial commit'"
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the project
echo "🔨 Building project..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Error: Build failed. No 'dist' directory created."
    exit 1
fi

echo "✅ Build successful!"

# Deploy to GitHub Pages if remote exists
if git remote get-url origin > /dev/null 2>&1; then
    echo "🌐 Deploying to GitHub Pages..."
    
    # Initialize gh-pages if it doesn't exist
    if ! git show-ref --verify --quiet refs/heads/gh-pages; then
        git checkout --orphan gh-pages
        git rm -rf .
        echo "# GitHub Stars Wiki" > README.md
        git add README.md
        git commit -m "Initialize gh-pages branch"
        git checkout main 2>/dev/null || git checkout master
    fi
    
    # Copy dist contents to gh-pages branch
    git checkout gh-pages
    git rm -rf . 2>/dev/null || true
    cp -r dist/* .
    cp -r dist/.* . 2>/dev/null || true
    
    # Create .nojekyll file
    touch .nojekyll
    
    git add .
    git commit -m "Deploy GitHub Stars Wiki $(date)"
    git push origin gh-pages
    
    # Return to main branch
    git checkout main 2>/dev/null || git checkout master
    
    echo "🎉 Successfully deployed to GitHub Pages!"
    echo "📍 Your site is available at: https://$(git config --get remote.origin.url | sed 's/.*github.com[:\/]\(.*\)\.git/\1.github.io/')"
else
    echo "📁 No GitHub remote found. Built files are in './dist' directory."
    echo "💡 To deploy to GitHub Pages:"
    echo "   1. Create a GitHub repository"
    echo "   2. git remote add origin https://github.com/username/repo.git"
    echo "   3. Run this script again"
    echo ""
    echo "💡 To deploy to other static hosts, upload the contents of './dist'"
fi

echo ""
echo "✨ Deployment complete! Your GitHub Stars Wiki is ready to use."
echo "📖 Don't forget to share your Personal Access Token with users!"