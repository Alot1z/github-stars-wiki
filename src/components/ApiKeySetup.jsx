import React, { useState } from 'react';
import { Github, Key, Eye, EyeOff, Shield, ExternalLink, ArrowRight, Moon, Sun } from 'lucide-react';

function ApiKeySetup({ onApiKeySet, isValidating }) {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('github-stars-wiki_dark_mode') === 'true';
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!apiKey.trim()) return;
    
    try {
      await onApiKeySet(apiKey.trim());
    } catch (error) {
      alert('Invalid GitHub API token. Please check your token and try again.');
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('github-stars-wiki_dark_mode', !darkMode);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="absolute top-4 right-4 p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
          title="Toggle theme"
        >
          {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                <Star className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                GitHub Stars Wiki
              </h1>
            </div>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">
              Organize Your Starred Repositories
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              A beautiful, local browser tool to explore and organize your GitHub stars
            </p>
          </div>

          {/* Setup Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
            <div className="mb-6">
              <div className="flex items-center justify-center mb-4">
                <Key className="h-12 w-12 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-center text-gray-900 dark:text-white mb-2">
                Setup Required
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-300 text-sm">
                Enter your GitHub Personal Access Token to get started
              </p>
            </div>

            {/* API Key Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  GitHub Personal Access Token
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    id="apiKey"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    {showKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={!apiKey.trim() || isValidating}
                className="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isValidating ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Validating Token...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </button>
            </form>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                  How to get your GitHub token:
                </h3>
                <ol className="list-decimal list-inside space-y-1 text-blue-800 dark:text-blue-200">
                  <li>Go to GitHub Settings → Developer settings → Personal access tokens</li>
                  <li>Click "Generate new token" → "Generate new token (classic)"</li>
                  <li>Give it a name like "GitHub Stars Wiki"</li>
                  <li>Select the <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">public_repo</code> and <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">read:user</code> scopes</li>
                  <li>Click "Generate token" and copy the token</li>
                </ol>
                <div className="mt-3">
                  <a
                    href="https://github.com/settings/tokens/new?scopes=public_repo,read:user&description=GitHub%20Stars%20Wiki"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                  >
                    Open GitHub Settings
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="text-center space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="font-medium text-gray-900 dark:text-white mb-1">🔐 Privacy First</div>
                <div className="text-gray-600 dark:text-gray-300 text-xs">All data stays local in your browser</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="font-medium text-gray-900 dark:text-white mb-1">🚀 Fast & Free</div>
                <div className="text-gray-600 dark:text-gray-300 text-xs">No servers, no costs, instant setup</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="font-medium text-gray-900 dark:text-white mb-1">📊 Smart Analytics</div>
                <div className="text-gray-600 dark:text-gray-300 text-xs">Automatic categorization and insights</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="font-medium text-gray-900 dark:text-white mb-1">🎨 Beautiful UI</div>
                <div className="text-gray-600 dark:text-gray-300 text-xs">Modern, responsive, dark mode ready</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApiKeySetup;