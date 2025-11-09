# GitHub Stars Wiki 🌟

A **universal, client-side GitHub Stars management tool** that anyone can use with their own API key. No server required - everything runs locally in your browser!

## ✨ Features

- 🔐 **Privacy-First**: Use your own GitHub API token, data never leaves your browser
- 📊 **Smart Analytics**: Beautiful charts and statistics about your starred repositories
- 🔍 **Advanced Search**: Filter by language, topics, stars, and more
- 🏷️ **Auto-Categorization**: Intelligent repository tagging and organization
- 🌙 **Dark Mode**: Full dark/light theme support
- 📱 **Mobile Responsive**: Works perfectly on all devices
- 💾 **Local Storage**: Cache your data for instant access
- 📤 **Export/Import**: Backup and share your starred repository data

## 🚀 Quick Start (5 Minutes)

1. **Clone or download this repository**
2. **Install dependencies**: `npm install`
3. **Start development**: `npm run dev`
4. **Get your GitHub Personal Access Token**:
   - Go to GitHub Settings → Developer settings → Personal access tokens
   - Create a token with `public_repo` scope
5. **Enter your token** in the app and start exploring!

### 🌐 Deploy to GitHub Pages

1. Push this code to your GitHub repository
2. Enable GitHub Pages in repository settings
3. Select source: "Deploy from a branch" → "main" → "/(root)"
4. Visit your GitHub Pages URL and add your API token!

## 🛠️ Technical Stack

- **React 18** - Modern UI framework
- **Vite** - Lightning fast build tool
- **Tailwind CSS** - Beautiful, responsive design
- **Recharts** - Interactive data visualizations
- **GitHub REST API** - Direct integration with GitHub
- **LocalStorage** - Client-side data persistence

## 📁 Project Structure

```
github-stars-wiki/
├── src/
│   ├── components/          # React components
│   ├── hooks/              # Custom hooks
│   ├── utils/              # Utility functions
│   └── App.jsx             # Main application
├── public/                 # Static assets
├── dist/                   # Production build
├── deploy.sh / deploy.ps1  # Deployment scripts
└── docs/                   # Documentation
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages

## 🔐 API Token Setup

1. Visit [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. Click "Generate new token"
3. Give it a name (e.g., "Stars Wiki")
4. Select scope: `public_repo` (only read access needed)
5. Copy the token and paste it into the app

**🔒 Security Note**: Your token is stored only in your browser's localStorage and never sent to any server.

## 📊 Features in Detail

### 🏷️ Smart Categorization
- Automatically categorizes repositories by language
- Quality scoring based on stars, forks, and activity
- Topic extraction and tagging
- Custom tag management

### 📈 Analytics Dashboard
- Repository distribution charts
- Language usage statistics
- Star history and trends
- Activity monitoring

### 🔍 Advanced Search
- Search by name, description, or language
- Filter by star count, last updated date
- Sort by various criteria
- Save custom searches

### 🌟 Universal Usage
Anyone can use this tool by:
1. Getting their own GitHub API token
2. Entering it in the application
3. Accessing their personal starred repositories data

## 🚀 Deployment

### Automatic GitHub Pages Deployment

**For Windows:**
```bash
.\deploy.ps1
```

**For Unix/macOS:**
```bash
chmod +x deploy.sh
./deploy.sh
```

These scripts will:
1. Build the application
2. Push to the `gh-pages` branch
3. Enable GitHub Pages
4. Provide you with the live URL

### Manual Deployment

1. Build: `npm run build`
2. Push `dist/` folder to your repository
3. Enable GitHub Pages in repository settings

## 🎯 Why This Tool?

- **No Server Required**: 100% client-side architecture
- **Privacy Focused**: Your data stays in your browser
- **Universal**: Anyone can use it with their own GitHub token
- **Beautiful Interface**: Modern, responsive design
- **Smart Features**: Intelligent categorization and analytics
- **Easy Deployment**: One-click GitHub Pages deployment

## 📝 License

MIT License - feel free to use, modify, and distribute!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Made with ❤️ for the GitHub community**