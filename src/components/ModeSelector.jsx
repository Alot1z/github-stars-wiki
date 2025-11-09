import React, { useState } from 'react';
import { Cpu, Key, Brain, Github, Settings, Check, AlertCircle } from 'lucide-react';

const ModeSelector = ({ selectedMode, onModeChange, onConfigUpdate }) => {
  const [showConfig, setShowConfig] = useState(false);
  const [config, setConfig] = useState({
    githubToken: '',
    llmProvider: '',
    llmApiKey: '',
    githubUsername: '',
    localLLMUrl: 'http://localhost:11434',
    gooseUrl: 'http://localhost:8080',
    cursorUrl: 'http://localhost:3000'
  });

  const modes = [
    {
      id: 'public',
      name: 'Public Mode',
      description: 'Browse any GitHub user\'s starred repositories',
      icon: Github,
      color: 'blue',
      requires: 'GitHub username',
      features: ['Basic repository info', 'No API key needed', 'Limited to public data']
    },
    {
      id: 'api',
      name: 'API Mode',
      description: 'Full access with GitHub Personal Access Token',
      icon: Key,
      color: 'green',
      requires: 'GitHub API token',
      features: ['Complete analytics', 'Advanced search', 'Full repository details', 'Export data']
    },
    {
      id: 'llm',
      name: 'AI Mode',
      description: 'AI-powered analysis with LLM integration',
      icon: Brain,
      color: 'purple',
      requires: 'LLM API key or local LLM',
      features: ['AI-generated insights', 'Smart recommendations', 'Learning paths', 'Trend analysis']
    }
  ];

  const llmProviders = [
    { id: 'openai', name: 'OpenAI GPT-4', url: 'https://platform.openai.com' },
    { id: 'claude', name: 'Anthropic Claude', url: 'https://console.anthropic.com' },
    { id: 'local', name: 'Local LLM (Ollama)', url: 'http://localhost:11434' },
    { id: 'goose', name: 'Goose CLI', url: 'http://localhost:8080' },
    { id: 'cursor', name: 'Cursor', url: 'http://localhost:3000' },
    { id: 'windsurf', name: 'Windsurf', url: 'http://localhost:3001' }
  ];

  const handleModeSelect = (modeId) => {
    onModeChange(modeId);
    if (modeId === 'public' || modeId === 'api' || modeId === 'llm') {
      setShowConfig(true);
    }
  };

  const handleConfigSave = () => {
    onConfigUpdate(config);
    setShowConfig(false);
  };

  const validateConfig = () => {
    if (selectedMode === 'public') {
      return config.githubUsername.trim() !== '';
    }
    if (selectedMode === 'api') {
      return config.githubToken.trim() !== '';
    }
    if (selectedMode === 'llm') {
      return (config.llmProvider && config.llmApiKey) || 
             (config.llmProvider === 'local' && config.localLLMUrl) ||
             (config.llmProvider && ['goose', 'cursor', 'windsurf'].includes(config.llmProvider));
    }
    return false;
  };

  const isConfigured = validateConfig();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          🌟 Universal GitHub Stars Wiki
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Choose your mode and start exploring GitHub repositories
        </p>
      </div>

      {/* Mode Selection */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isSelected = selectedMode === mode.id;
          
          return (
            <div
              key={mode.id}
              onClick={() => handleModeSelect(mode.id)}
              className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md'
              }`}
            >
              {isSelected && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full p-1">
                  <Check className="w-4 h-4" />
                </div>
              )}
              
              <div className="flex items-center mb-4">
                <Icon className={`w-8 h-8 mr-3 text-${mode.color}-500`} />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {mode.name}
                  </h3>
                  <p className="text-sm text-gray-500">{mode.requires}</p>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {mode.description}
              </p>
              
              <ul className="space-y-2">
                {mode.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Configuration Panel */}
      {showConfig && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Configure {modes.find(m => m.id === selectedMode)?.name}
            </h2>
            <Settings className="w-6 h-6 text-gray-500" />
          </div>

          {/* Public Mode Config */}
          {selectedMode === 'public' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  GitHub Username
                </label>
                <input
                  type="text"
                  value={config.githubUsername}
                  onChange={(e) => setConfig({ ...config, githubUsername: e.target.value })}
                  placeholder="e.g., octocat"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Enter any GitHub username to view their starred repositories
                </p>
              </div>
            </div>
          )}

          {/* API Mode Config */}
          {selectedMode === 'api' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  GitHub Personal Access Token
                </label>
                <input
                  type="password"
                  value={config.githubToken}
                  onChange={(e) => setConfig({ ...config, githubToken: e.target.value })}
                  placeholder="ghp_xxxxxxxxxxxx"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Create a token at{' '}
                  <a 
                    href="https://github.com/settings/tokens" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    github.com/settings/tokens
                  </a>
                  {' '}with `public_repo` scope
                </p>
              </div>
            </div>
          )}

          {/* LLM Mode Config */}
          {selectedMode === 'llm' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  LLM Provider
                </label>
                <select
                  value={config.llmProvider}
                  onChange={(e) => setConfig({ ...config, llmProvider: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Select a provider</option>
                  {llmProviders.map(provider => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* API Key for Cloud LLMs */}
              {config.llmProvider && ['openai', 'claude'].includes(config.llmProvider) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    API Key
                  </label>
                  <input
                    type="password"
                    value={config.llmApiKey}
                    onChange={(e) => setConfig({ ...config, llmApiKey: e.target.value })}
                    placeholder="Enter your API key"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Get your API key from{' '}
                    <a 
                      href={llmProviders.find(p => p.id === config.llmProvider)?.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      {llmProviders.find(p => p.id === config.llmProvider)?.name}
                    </a>
                  </p>
                </div>
              )}

              {/* Local LLM Configuration */}
              {config.llmProvider === 'local' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Local LLM URL
                  </label>
                  <input
                    type="url"
                    value={config.localLLMUrl}
                    onChange={(e) => setConfig({ ...config, localLLMUrl: e.target.value })}
                    placeholder="http://localhost:11434"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Default Ollama URL. Make sure your local LLM is running.
                  </p>
                </div>
              )}

              {/* Development Tool Configuration */}
              {config.llmProvider && ['goose', 'cursor', 'windsurf'].includes(config.llmProvider) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {config.llmProvider.toUpperCase()} URL
                  </label>
                  <input
                    type="url"
                    value={config.llmProvider === 'goose' ? config.gooseUrl : 
                           config.llmProvider === 'cursor' ? config.cursorUrl : 
                           'http://localhost:3001'}
                    onChange={(e) => {
                      if (config.llmProvider === 'goose') {
                        setConfig({ ...config, gooseUrl: e.target.value });
                      } else if (config.llmProvider === 'cursor') {
                        setConfig({ ...config, cursorUrl: e.target.value });
                      }
                    }}
                    placeholder={`http://localhost:${config.llmProvider === 'goose' ? '8080' : '3000'}`}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Make sure {config.llmProvider} is running and accessible.
                  </p>
                </div>
              )}

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm text-blue-800 dark:text-blue-200">
                    <p className="font-semibold mb-1">AI Mode Features:</p>
                    <ul className="space-y-1 text-blue-700 dark:text-blue-300">
                      <li>• Smart repository analysis and insights</li>
                      <li>• AI-generated learning recommendations</li>
                      <li>• Trend analysis and future predictions</li>
                      <li>• Personalized repository suggestions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 mt-6">
            <button
              onClick={() => setShowConfig(false)}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={handleConfigSave}
              disabled={!isConfigured}
              className={`px-6 py-2 rounded-lg text-white font-medium transition-colors ${
                isConfigured
                  ? 'bg-blue-500 hover:bg-blue-600'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {isConfigured ? 'Start Exploring' : 'Complete Configuration'}
            </button>
          </div>
        </div>
      )}

      {/* Status Messages */}
      {selectedMode && isConfigured && !showConfig && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center">
            <Check className="w-5 h-5 text-green-500 mr-2" />
            <span className="text-green-800 dark:text-green-200">
              {modes.find(m => m.id === selectedMode)?.name} is configured and ready to use!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModeSelector;