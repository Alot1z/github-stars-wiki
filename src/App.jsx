import React, { useState, useEffect } from 'react';
import { Moon, Sun, Github, Star, Settings, Search, Filter, Download, Upload, Trash2, RefreshCw, Brain, Key, Users } from 'lucide-react';
import ModeSelector from './components/ModeSelector.jsx';
import RepositoryGrid from './components/RepositoryGrid.jsx';
import StatisticsDashboard from './components/StatisticsDashboard.jsx';
import SearchAndFilter from './components/SearchAndFilter.jsx';
import LoadingProgress from './components/LoadingProgress.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import AIInsightsPanel from './components/AIInsightsPanel.jsx';

// Simple hooks for demonstration
const useStorage = () => {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('github-stars-wiki_api_key') || '');
  const [storageAvailable, setStorageAvailable] = useState(true);

  const saveApiKey = (key) => {
    setApiKey(key);
    try {
      localStorage.setItem('github-stars-wiki_api_key', key);
    } catch (error) {
      setStorageAvailable(false);
    }
  };

  const clearApiKey = () => {
    setApiKey('');
    localStorage.removeItem('github-stars-wiki_api_key');
  };

  return {
    apiKey,
    saveApiKey,
    clearApiKey,
    storageAvailable
  };
};

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('github-stars-wiki_dark_mode') === 'true';
  });
  
  const [currentView, setCurrentView] = useState('mode-selector');
  const [showSettings, setShowSettings] = useState(false);
  const [selectedRepository, setSelectedRepository] = useState(null);
  const [showAIInsights, setShowAIInsights] = useState(false);
  
  // Mode management
  const [selectedMode, setSelectedMode] = useState('');
  const [config, setConfig] = useState({});
  const [isConfigured, setIsConfigured] = useState(false);
  
  // Data state
  const [starsData, setStarsData] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Storage hooks
  const { apiKey, saveApiKey, clearApiKey, storageAvailable } = useStorage();

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('github-stars-wiki_dark_mode', darkMode);
  }, [darkMode]);

  const handleModeChange = (mode) => {
    setSelectedMode(mode);
    setCurrentView('mode-selector');
  };

  const handleConfigUpdate = (newConfig) => {
    setConfig(newConfig);
    
    // Validate configuration
    let configured = false;
    if (mode === 'public') {
      configured = newConfig.githubUsername && newConfig.githubUsername.trim() !== '';
    } else if (mode === 'api') {
      configured = newConfig.githubToken && newConfig.githubToken.trim() !== '';
    } else if (mode === 'llm') {
      configured = newConfig.llmProvider && (newConfig.llmApiKey || newConfig.localLLMUrl);
    }
    
    setIsConfigured(configured);
    if (configured) {
      setCurrentView('grid');
      // Load demo data for now
      loadDemoData();
    }
  };

  const loadDemoData = () => {
    setLoading(true);
    // Simulate loading delay
    setTimeout(() => {
      const demoData = [
        {
          id: 'demo-1',
          name: 'react',
          full_name: 'facebook/react',
          description: 'A declarative, efficient, and flexible JavaScript library for building user interfaces.',
          html_url: 'https://github.com/facebook/react',
          stargazers_count: 220000,
          forks_count: 46000,
          language: 'JavaScript',
          owner: { login: 'facebook', html_url: 'https://github.com/facebook' },
          starred_at: new Date().toISOString(),
          topics: ['react', 'javascript', 'library', 'ui'],
          category: 'Frontend',
          qualityScore: 95,
          aiAnalysis: {
            Summary: 'React is a groundbreaking JavaScript library that revolutionized how we build user interfaces. Its component-based architecture and virtual DOM make it incredibly efficient for creating complex, interactive web applications.',
            TechnicalAssessment: {
              Complexity: 'High',
              Popularity: 'Very High',
              Activity: 'Very Active'
            },
            UseCases: ['Single Page Applications', 'Mobile Apps', 'Desktop Applications', 'Component Libraries'],
            LearningValue: ['Component-based thinking', 'State management', 'Virtual DOM', 'Hooks patterns'],
            SimilarProjects: ['Vue.js', 'Angular', 'Svelte', 'Solid.js'],
            Recommendations: ['Essential for modern web development', 'Great for building scalable applications', 'Strong ecosystem']
          }
        },
        {
          id: 'demo-2',
          name: 'typescript',
          full_name: 'microsoft/TypeScript',
          description: 'TypeScript is a superset of JavaScript that compiles to clean JavaScript output.',
          html_url: 'https://github.com/microsoft/TypeScript',
          stargazers_count: 99000,
          forks_count: 12000,
          language: 'TypeScript',
          owner: { login: 'microsoft', html_url: 'https://github.com/microsoft' },
          starred_at: new Date().toISOString(),
          topics: ['typescript', 'javascript', 'language', 'microsoft'],
          category: 'Language',
          qualityScore: 92,
          aiAnalysis: {
            Summary: 'TypeScript brings static typing to JavaScript, making large-scale JavaScript applications more maintainable and less error-prone.',
            TechnicalAssessment: {
              Complexity: 'Medium',
              Popularity: 'Very High',
              Activity: 'Very Active'
            },
            UseCases: ['Enterprise Applications', 'Large Codebases', 'Type Safety', 'Better IDE Support'],
            LearningValue: ['Type systems', 'Static analysis', 'Generics', 'Decorators'],
            SimilarProjects: ['Flow', 'Elm', 'PureScript', 'ReasonML'],
            Recommendations: ['Essential for team development', 'Great for large projects', 'Improves code quality']
          }
        },
        {
          id: 'demo-3',
          name: 'vscode',
          full_name: 'microsoft/vscode',
          description: 'Visual Studio Code - a lightweight but powerful source code editor.',
          html_url: 'https://github.com/microsoft/vscode',
          stargazers_count: 147000,
          forks_count: 27000,
          language: 'TypeScript',
          owner: { login: 'microsoft', html_url: 'https://github.com/microsoft' },
          starred_at: new Date().toISOString(),
          topics: ['vscode', 'editor', 'electron', 'microsoft'],
          category: 'Tool',
          qualityScore: 94,
          aiAnalysis: {
            Summary: 'VS Code has become the de facto standard for code editing, combining simplicity with powerful extensibility.',
            TechnicalAssessment: {
              Complexity: 'High',
              Popularity: 'Very High',
              Activity: 'Very Active'
            },
            UseCases: ['Web Development', 'Mobile Development', 'Data Science', 'General Coding'],
            LearningValue: ['Extension development', 'Language Server Protocol', 'Editor APIs', 'Performance optimization'],
            SimilarProjects: ['Atom', 'Sublime Text', 'WebStorm', 'Vim'],
            Recommendations: ['Excellent for all developers', 'Huge extension ecosystem', 'Great performance']
          }
        }
      ];
      
      setStarsData(demoData);
      setUserProfile({
        login: config.githubUsername || 'demo-user',
        name: 'Demo User',
        bio: 'Demonstrating the Universal GitHub Stars Wiki',
        avatar_url: 'https://github.com/github.png',
        followers: 100,
        following: 50,
        public_repos: 25
      });
      setLoading(false);
    }, 1000);
  };

  const handleRepositorySelect = (repository) => {
    setSelectedRepository(repository);
    setShowAIInsights(true);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleRefresh = () => {
    loadDemoData();
  };

  // Get mode info
  const getModeInfo = () => {
    switch (selectedMode) {
      case 'public':
        return {
          title: 'Public Mode',
          description: 'Browse any GitHub user\'s starred repositories',
          icon: Users
        };
      case 'api':
        return {
          title: 'API Mode', 
          description: 'Full GitHub API access with Personal Access Token',
          icon: Key
        };
      case 'llm':
        return {
          title: 'AI Mode',
          description: 'AI-powered repository analysis and insights',
          icon: Brain
        };
      default:
        return {
          title: 'Select Mode',
          description: 'Choose how you want to explore GitHub',
          icon: Github
        };
    }
  };

  const modeInfo = getModeInfo();
  const ModeIcon = modeInfo.icon;

  // Show mode selector if no mode is selected
  if (!selectedMode) {
    return (
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
          <ModeSelector 
            selectedMode={selectedMode}
            onModeChange={handleModeChange}
            onConfigUpdate={handleConfigUpdate}
          />
        </div>
      </div>
    );
  }

  // Show configuration screen if mode is selected but not configured
  if (selectedMode && !isConfigured) {
    return (
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
          <ModeSelector 
            selectedMode={selectedMode}
            onModeChange={handleModeChange}
            onConfigUpdate={handleConfigUpdate}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <ModeIcon className="w-6 h-6 text-blue-500" />
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  GitHub Stars Wiki - {modeInfo.title}
                </h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setCurrentView(currentView === 'grid' ? 'dashboard' : 'grid')}
                  className={`p-2 rounded-lg ${currentView === 'grid' ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
                >
                  {currentView === 'grid' ? <Settings className="w-5 h-5" /> : <Github className="w-5 h-5" />}
                </button>
                
                <button
                  onClick={() => setShowSettings(true)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Settings className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Mode Info Bar */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              {modeInfo.description}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {loading && <LoadingProgress />}
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <Trash2 className="w-5 h-5 text-red-500 mr-2" />
                <span className="text-red-800 dark:text-red-200">{error}</span>
              </div>
            </div>
          )}

          {!loading && !error && (
            <>
              {/* Search Bar */}
              {currentView === 'grid' && (
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search repositories..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* Content Views */}
              {currentView === 'grid' && (
                <RepositoryGrid
                  repositories={starsData.filter(repo => 
                    repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    repo.description?.toLowerCase().includes(searchQuery.toLowerCase())
                  )}
                  onRepositorySelect={handleRepositorySelect}
                  selectedMode={selectedMode}
                  features={{ aiAnalysis: selectedMode === 'llm' }}
                />
              )}

              {currentView === 'dashboard' && (
                <StatisticsDashboard
                  repositories={starsData}
                  userProfile={userProfile}
                  selectedMode={selectedMode}
                  features={{ aiAnalysis: selectedMode === 'llm' }}
                />
              )}
            </>
          )}
        </main>

        {/* Settings Modal */}
        {showSettings && (
          <SettingsModal
            onClose={() => setShowSettings(false)}
            onModeChange={handleModeChange}
            onConfigUpdate={handleConfigUpdate}
            currentMode={selectedMode}
            config={config}
            cacheStats={{ size: 0 }}
            onClearCache={() => {}}
          />
        )}

        {/* AI Insights Modal */}
        {showAIInsights && selectedRepository && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedRepository.full_name}
                  </h2>
                  <button
                    onClick={() => setShowAIInsights(false)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <AIInsightsPanel
                  repository={selectedRepository}
                  aiAnalysis={selectedRepository.aiAnalysis}
                  onAnalyze={() => {}}
                  isAnalyzing={false}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;