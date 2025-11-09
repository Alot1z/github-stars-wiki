import React, { useState, useRef } from 'react';
import { X, Key, Eye, EyeOff, Download, Upload, Trash2, Shield, Info, ExternalLink } from 'lucide-react';

function SettingsModal({ 
  apiKey, 
  onApiKeyChange, 
  onClose, 
  onExport, 
  onImport, 
  onClearCache 
}) {
  const [showApiKey, setShowApiKey] = useState(false);
  const [newApiKey, setNewApiKey] = useState(apiKey || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpdateApiKey = async () => {
    if (!newApiKey.trim()) return;
    
    setIsUpdating(true);
    try {
      await onApiKeyChange(newApiKey.trim());
      alert('API key updated successfully!');
    } catch (error) {
      alert('Failed to update API key: ' + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file && onImport) {
      onImport(file);
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const maskApiKey = (key) => {
    if (!key) return '';
    if (key.length <= 10) return key;
    return key.substring(0, 7) + '*'.repeat(key.length - 10) + key.substring(key.length - 3);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* API Key Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Key className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                GitHub API Configuration
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Personal Access Token
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={newApiKey}
                    onChange={(e) => setNewApiKey(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your GitHub token"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    {showApiKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Current: {maskApiKey(apiKey)}
                </p>
              </div>

              <button
                onClick={handleUpdateApiKey}
                disabled={!newApiKey.trim() || isUpdating}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {isUpdating ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : null}
                <span>Update API Key</span>
              </button>
            </div>

            {/* API Info */}
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                    Required Scopes:
                  </h4>
                  <ul className="text-blue-800 dark:text-blue-200 space-y-1">
                    <li>• <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">public_repo</code> - Access public repositories</li>
                    <li>• <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">read:user</code> - Read user profile</li>
                  </ul>
                  <div className="mt-2">
                    <a
                      href="https://github.com/settings/tokens"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                    >
                      Manage tokens on GitHub
                      <ExternalLink className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Data Management
              </h3>
            </div>

            <div className="space-y-4">
              {/* Export */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Export Data</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Download all your repository data as JSON
                  </p>
                </div>
                <button
                  onClick={onExport}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </div>

              {/* Import */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Import Data</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Restore data from a previous export
                  </p>
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                    id="import-settings"
                  />
                  <label
                    htmlFor="import-settings"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Import
                  </label>
                </div>
              </div>

              {/* Clear Cache */}
              <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <div>
                  <h4 className="font-medium text-red-900 dark:text-red-100">Clear Cache</h4>
                  <p className="text-sm text-red-800 dark:text-red-200">
                    Remove all local data and start fresh
                  </p>
                </div>
                <button
                  onClick={onClearCache}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </div>

          {/* Privacy Information */}
          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Privacy & Security
                </h4>
                <div className="text-gray-600 dark:text-gray-300 space-y-2">
                  <p>• All data is stored locally in your browser</p>
                  <p>• Your GitHub API key is never sent to any server</p>
                  <p>• No tracking or analytics are collected</p>
                  <p>• You can clear all data at any time</p>
                  <p>• This tool works completely offline after initial data fetch</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsModal;