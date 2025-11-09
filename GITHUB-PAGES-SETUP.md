# 🌐 GitHub Pages Deployment Guide

Deploy your GitHub Stars Wiki to GitHub Pages for free hosting!

## 📋 Prerequisites

- GitHub account
- This repository pushed to GitHub
- GitHub CLI (optional, for easier deployment)

## 🚀 Method 1: Automatic Deployment (Recommended)

### Using the Deployment Scripts

**For Windows:**
```powershell
.\deploy.ps1
```

**For Mac/Linux:**
```bash
chmod +x deploy.sh
./deploy.sh
```

These scripts will:
✅ Build the application  
✅ Create and push to `gh-pages` branch  
✅ Enable GitHub Pages  
✅ Provide you with the live URL  

## 🚀 Method 2: Manual GitHub Pages Setup

### Step 1: Build the Application
```bash
npm run build
```

### Step 2: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Under "Build and deployment", select:
   - Source: **Deploy from a branch**
   - Branch: **main** (or your default branch)
   - Folder: **/(root)**

### Step 3: Commit and Push
```bash
git add .
git commit -m "Add GitHub Pages build"
git push origin main
```

### Step 4: Wait for Deployment
GitHub will automatically deploy your site in 1-2 minutes.
Visit your repository's **Settings → Pages** to see the deployment URL.

## 🚀 Method 3: GitHub Actions (Automatic)

### Create `.github/workflows/deploy.yml`
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

### Benefits of GitHub Actions
✅ Automatic deployment on every push  
✅ No manual steps required  
✅ Professional CI/CD pipeline  
✅ Rollback capability  

## 🔧 Custom Domain (Optional)

### Step 1: Create CNAME file
```bash
echo "yourdomain.com" > public/CNAME
git add public/CNAME
git commit -m "Add custom domain"
git push origin main
```

### Step 2: Configure DNS
Go to your domain provider and add a CNAME record:
- **Host/Name**: `www` (or `@` for root domain)
- **Value**: `your-username.github.io`
- **TTL**: 3600 (or default)

### Step 3: Update GitHub Pages Settings
1. Go to repository **Settings → Pages**
2. Under "Custom domain", enter your domain
3. Check "Enforce HTTPS"

## 🎯 Important Notes

### GitHub Pages Limitations
✅ **Works perfectly** - This app is 100% client-side  
✅ No server-side requirements  
✅ All features work on GitHub Pages  
✅ Fast loading with GitHub's CDN  

### API Token on GitHub Pages
- Users will need to enter their own GitHub API token
- Tokens are stored in browser localStorage
- No server-side storage required
- Perfectly secure for GitHub Pages

## 📊 What Works on GitHub Pages

✅ GitHub API integration  
✅ Local storage and caching  
✅ Charts and analytics  
✅ Search and filtering  
✅ Dark/light themes  
✅ Export/import functionality  
✅ Responsive design  

## 🔍 Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### GitHub Pages 404 Error
1. Check deployment status in repository settings
2. Ensure the `dist` folder is pushed
3. Verify branch and folder settings

### CORS Issues
Not applicable - this app doesn't use any external APIs except GitHub API, which supports CORS.

## 🌟 Success!

Once deployed, anyone can:
1. Visit your GitHub Pages URL
2. Enter their GitHub API token
3. Access their personal starred repository data
4. Use all features without any server dependencies

**Your universal GitHub Stars Wiki is now live! 🎉**

---

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Production Build](https://vitejs.dev/guide/build.html)
- [GitHub REST API](https://docs.github.com/en/rest)