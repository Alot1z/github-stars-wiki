# 🚀 Quick Start Guide - GitHub Stars Wiki

Get your universal GitHub Stars Wiki running in **5 minutes**!

## ⚡ Instant Setup

### 1. Get Your Files
You have two options:
- **Option A**: Clone this repository: `git clone <your-repo-url>`
- **Option B**: Download and extract the ZIP file

### 2. Install Dependencies
```bash
cd github-stars-wiki
npm install
```

### 3. Start the Application
```bash
npm run dev
```
Open `http://localhost:5173` in your browser!

### 4. Get GitHub API Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name: "Stars Wiki"
4. Check the box: `public_repo` (only read access needed)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)

### 5. Add Your Token
- Paste your token in the application
- Click "Connect to GitHub"
- Wait for your data to load (this may take a minute for the first time)

## 🎉 You're Done!

Now you can:
- 📊 View beautiful analytics of your starred repos
- 🔍 Search and filter your collection
- 🏷️ See automatic categorization
- 📱 Use on any device
- 🌙 Switch between light/dark themes

## 🌐 Deploy to GitHub Pages (Optional)

Want to share this with others or access it online?

### One-Click Deployment
```bash
# For Windows
.\deploy.ps1

# For Mac/Linux
chmod +x deploy.sh
./deploy.sh
```

### Manual Deployment
1. Build: `npm run build`
2. Push to GitHub
3. Enable GitHub Pages in repository settings
4. Select source: "Deploy from a branch" → "main" → "/(root)"

## 🔐 Security Note

- Your GitHub token is stored **only** in your browser
- It's never sent to any server
- Only you can see your starred repositories
- The token is used to read public repository information only

## ❓ Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Open an issue on GitHub for support
- All features work offline once data is cached

**🌟 Happy star exploring!**