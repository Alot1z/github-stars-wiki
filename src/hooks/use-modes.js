import { useState, useCallback, useEffect } from 'react';
import GitHubScraper from '../utils/github-scraping';
import LLMAnalyzer from '../utils/llm-analyzer';

const useModes = () => {
  const [selectedMode, setSelectedMode] = useState('');
  const [config, setConfig] = useState({});
  const [isConfigured, setIsConfigured] = useState(false);
  const [scraper] = useState(() => new GitHubScraper());
  const [llmAnalyzer, setLLMAnalyzer] = useState(null);

  // Initialize LLM analyzer when mode and config are ready
  useEffect(() => {
    if (selectedMode === 'llm' && config.llmProvider && config.llmApiKey) {
      const analyzer = new LLMAnalyzer(config.llmProvider, config.llmApiKey);
      setLLMAnalyzer(analyzer);
    } else if (selectedMode === 'llm' && config.llmProvider === 'local' && config.localLLMUrl) {
      const analyzer = new LLMAnalyzer('local', null);
      analyzer.baseURLs.local = config.localLLMUrl;
      setLLMAnalyzer(analyzer);
    } else if (selectedMode === 'llm' && config.llmProvider && ['goose', 'cursor', 'windsurf'].includes(config.llmProvider)) {
      const analyzer = new LLMAnalyzer(config.llmProvider, config.llmApiKey || 'default');
      setLLMAnalyzer(analyzer);
    } else {
      setLLMAnalyzer(null);
    }
  }, [selectedMode, config]);

  const validateConfig = useCallback(() => {
    switch (selectedMode) {
      case 'public':
        return config.githubUsername && config.githubUsername.trim() !== '';
      case 'api':
        return config.githubToken && config.githubToken.trim() !== '';
      case 'llm':
        return (
          (config.llmProvider && config.llmApiKey) ||
          (config.llmProvider === 'local' && config.localLLMUrl) ||
          (config.llmProvider && ['goose', 'cursor', 'windsurf'].includes(config.llmProvider))
        );
      default:
        return false;
    }
  }, [selectedMode, config]);

  useEffect(() => {
    setIsConfigured(validateConfig());
  }, [validateConfig]);

  const changeMode = useCallback((mode) => {
    setSelectedMode(mode);
    setIsConfigured(false);
  }, []);

  const updateConfig = useCallback((newConfig) => {
    setConfig(newConfig);
  }, []);

  const fetchStarsData = useCallback(async (username = null, page = 1) => {
    try {
      switch (selectedMode) {
        case 'public':
          if (!config.githubUsername) {
            throw new Error('GitHub username required for public mode');
          }
          return await scraper.getUserStars(username || config.githubUsername, page);

        case 'api':
          if (!config.githubToken) {
            throw new Error('GitHub token required for API mode');
          }
          return await scraper.getUserStars(username, page); // API token is used internally

        case 'llm':
          // LLM mode can work with or without GitHub API token
          const targetUsername = username || config.githubUsername;
          if (!targetUsername) {
            throw new Error('GitHub username required for LLM mode');
          }
          const stars = await scraper.getUserStars(targetUsername, page);
          
          // Enhance with LLM analysis if available
          if (llmAnalyzer && stars.length > 0) {
            const enhancedStars = await Promise.all(
              stars.map(async (star) => {
                try {
                  const analysis = await llmAnalyzer.analyzeRepository(star, targetUsername);
                  return { ...star, aiAnalysis: analysis };
                } catch (error) {
                  console.warn(`LLM analysis failed for ${star.name}:`, error);
                  return star;
                }
              })
            );
            return enhancedStars;
          }
          return stars;

        default:
          throw new Error('No mode selected');
      }
    } catch (error) {
      console.error('Failed to fetch stars data:', error);
      throw error;
    }
  }, [selectedMode, config, scraper, llmAnalyzer]);

  const fetchRepositoryDetails = useCallback(async (owner, repo) => {
    try {
      const details = await scraper.getRepositoryDetails(owner, repo);
      
      // Enhance with LLM analysis if in LLM mode
      if (selectedMode === 'llm' && llmAnalyzer) {
        try {
          const analysis = await llmAnalyzer.analyzeRepository(details, owner);
          return { ...details, aiAnalysis: analysis };
        } catch (error) {
          console.warn(`LLM analysis failed for ${owner}/${repo}:`, error);
          return details;
        }
      }
      
      return details;
    } catch (error) {
      console.error('Failed to fetch repository details:', error);
      throw error;
    }
  }, [selectedMode, scraper, llmAnalyzer]);

  const fetchUserProfile = useCallback(async (username = null) => {
    try {
      const targetUsername = username || config.githubUsername;
      if (!targetUsername) {
        throw new Error('Username required');
      }
      
      return await scraper.getUserProfile(targetUsername);
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      throw error;
    }
  }, [config.githubUsername, scraper]);

  const searchRepositories = useCallback(async (query, language = '', sort = 'stars') => {
    try {
      return await scraper.searchRepositories(query, language, sort);
    } catch (error) {
      console.error('Failed to search repositories:', error);
      throw error;
    }
  }, [scraper]);

  const analyzeRepositoryWithAI = useCallback(async (repositoryData) => {
    if (!llmAnalyzer) {
      throw new Error('LLM analyzer not available');
    }

    try {
      const username = config.githubUsername || repositoryData.owner?.login || 'unknown';
      return await llmAnalyzer.analyzeRepository(repositoryData, username);
    } catch (error) {
      console.error('Failed to analyze repository with AI:', error);
      throw error;
    }
  }, [llmAnalyzer, config.githubUsername]);

  const getAvailableFeatures = useCallback(() => {
    const features = {
      basicView: true,
      userProfile: true,
      searchRepositories: true,
      exportData: true,
      darkMode: true,
      mobileResponsive: true
    };

    switch (selectedMode) {
      case 'public':
        return {
          ...features,
          publicStars: true,
          basicAnalytics: true,
          limitedData: true,
          rateLimitWarning: true
        };

      case 'api':
        return {
          ...features,
          fullGitHubAPI: true,
          advancedAnalytics: true,
          detailedRepositoryInfo: true,
          exportFullData: true,
          realTimeData: true,
          rateLimitHigh: true
        };

      case 'llm':
        return {
          ...features,
          aiPoweredAnalysis: true,
          smartRecommendations: true,
          learningPaths: true,
          trendAnalysis: true,
          repositoryInsights: true,
          enhancedSearch: true
        };

      default:
        return features;
    }
  }, [selectedMode]);

  const getModeDescription = useCallback(() => {
    switch (selectedMode) {
      case 'public':
        return {
          title: 'Public Mode',
          description: 'Browse any GitHub user\'s starred repositories',
          limitations: [
            'Rate limited to 60 requests per hour',
            'Basic repository information only',
            'No access to private data',
            'Limited search capabilities'
          ],
          benefits: [
            'No authentication required',
            'Works with any public GitHub user',
            'Fast and simple to use'
          ]
        };

      case 'api':
        return {
          title: 'API Mode',
          description: 'Full GitHub API access with Personal Access Token',
          limitations: [],
          benefits: [
            '5000 requests per hour',
            'Complete repository details',
            'Advanced search and filtering',
            'Real-time data',
            'Export capabilities'
          ]
        };

      case 'llm':
        return {
          title: 'AI Mode',
          description: 'AI-powered repository analysis and insights',
          limitations: [
            'Requires LLM API key or local LLM',
            'AI analysis may take longer',
            'Depends on LLM availability'
          ],
          benefits: [
            'Smart repository insights',
            'AI-generated recommendations',
            'Learning path suggestions',
            'Trend analysis',
            'Personalized analysis'
          ]
        };

      default:
        return {
          title: 'Select a Mode',
          description: 'Choose how you want to explore GitHub repositories',
          limitations: [],
          benefits: []
        };
    }
  }, [selectedMode]);

  const clearCache = useCallback(() => {
    scraper.clearCache();
  }, [scraper]);

  const getCacheStats = useCallback(() => {
    return scraper.getCacheStats();
  }, [scraper]);

  return {
    // Mode management
    selectedMode,
    config,
    isConfigured,
    changeMode,
    updateConfig,
    validateConfig,

    // Data fetching
    fetchStarsData,
    fetchRepositoryDetails,
    fetchUserProfile,
    searchRepositories,
    analyzeRepositoryWithAI,

    // Features and info
    getAvailableFeatures,
    getModeDescription,

    // Cache management
    clearCache,
    getCacheStats,

    // Tools
    scraper,
    llmAnalyzer
  };
};

export default useModes;