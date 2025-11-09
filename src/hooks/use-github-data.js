import { useState, useEffect, useCallback, useRef } from 'react';
import GitHubAPIClient from '../utils/github-api.js';
import RepoAnalyzer from '../utils/repo-analyzer.js';

/**
 * Hook for managing GitHub repository data
 */
export function useGitHubData() {
  const [repositories, setRepositories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  
  const apiClientRef = useRef(null);
  const analyzerRef = useRef(null);

  // Initialize clients
  useEffect(() => {
    apiClientRef.current = new GitHubAPIClient();
    analyzerRef.current = new RepoAnalyzer();
  }, []);

  // Load cached data on mount
  useEffect(() => {
    const cachedData = localStorage.getItem('github-stars-wiki_repositories');
    const cachedTime = localStorage.getItem('github-stars-wiki_last_updated');
    
    if (cachedData) {
      try {
        const parsed = JSON.parse(cachedData);
        setRepositories(parsed);
      } catch (error) {
        console.error('Failed to load cached data:', error);
      }
    }
    
    if (cachedTime) {
      setLastUpdated(new Date(cachedTime));
    }
  }, []);

  const setApiKey = useCallback(async (token) => {
    if (!apiClientRef.current) return false;
    
    try {
      apiClientRef.current.setApiKey(token);
      
      // Validate the token
      const profile = await apiClientRef.current.getUserProfile();
      return !!profile;
    } catch (error) {
      console.error('Failed to set API key:', error);
      throw new Error('Invalid GitHub API token');
    }
  }, []);

  const fetchRepositories = useCallback(async (apiKey, onProgress) => {
    if (!apiClientRef.current || !analyzerRef.current) {
      throw new Error('GitHub client not initialized');
    }

    setIsLoading(true);
    setError(null);
    setProgress({ loaded: 0, total: null, message: 'Initializing...' });

    try {
      // Set API key and validate
      await setApiKey(apiKey);
      
      // Fetch repositories
      setProgress({ loaded: 0, total: null, message: 'Fetching starred repositories...' });
      
      const repos = await apiClientRef.current.getAllStarredRepos((progressInfo) => {
        const message = `Fetched ${progressInfo.loaded} repositories${progressInfo.isLastPage ? ' (Complete!)' : '...'}`;
        setProgress({
          loaded: progressInfo.loaded,
          total: progressInfo.isLastPage ? progressInfo.loaded : null,
          message
        });
        
        if (onProgress) {
          onProgress(progressInfo);
        }
      });

      setProgress({ loaded: repos.length, total: repos.length, message: 'Analyzing repositories...' });

      // Analyze repositories
      const analyzedRepos = analyzerRef.current.analyzeRepositories(repos);
      
      // Sort by last updated (most recent first)
      analyzedRepos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

      // Cache the results
      localStorage.setItem('github-stars-wiki_repositories', JSON.stringify(analyzedRepos));
      localStorage.setItem('github-stars-wiki_last_updated', new Date().toISOString());

      setRepositories(analyzedRepos);
      setLastUpdated(new Date());
      setProgress(null);

      return analyzedRepos;
    } catch (error) {
      console.error('Failed to fetch repositories:', error);
      setError(error.message);
      setProgress(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [setApiKey]);

  const refreshRepository = useCallback(async (owner, repoName) => {
    if (!apiClientRef.current || !analyzerRef.current) {
      throw new Error('GitHub client not initialized');
    }

    try {
      const repoDetails = await apiClientRef.current.getRepoDetails(owner, repoName);
      const analyzed = analyzerRef.current.analyzeRepositories([repoDetails])[0];
      
      // Update the repository in the list
      setRepositories(prev => prev.map(repo => 
        repo.id === analyzed.id ? analyzed : repo
      ));

      // Update cache
      const updatedList = repositories.map(repo => 
        repo.id === analyzed.id ? analyzed : repo
      );
      localStorage.setItem('github-stars-wiki_repositories', JSON.stringify(updatedList));

      return analyzed;
    } catch (error) {
      console.error('Failed to refresh repository:', error);
      throw error;
    }
  }, [repositories]);

  const clearCache = useCallback(() => {
    localStorage.removeItem('github-stars-wiki_repositories');
    localStorage.removeItem('github-stars-wiki_last_updated');
    setRepositories([]);
    setLastUpdated(null);
    
    if (apiClientRef.current) {
      apiClientRef.current.clearCache();
    }
  }, []);

  const exportData = useCallback(() => {
    return {
      repositories,
      lastUpdated,
      exportedAt: new Date().toISOString(),
      version: '1.0.0'
    };
  }, [repositories, lastUpdated]);

  const importData = useCallback((data) => {
    if (!data || !data.repositories) {
      throw new Error('Invalid data format');
    }

    setRepositories(data.repositories);
    setLastUpdated(data.lastUpdated ? new Date(data.lastUpdated) : new Date());
    
    localStorage.setItem('github-stars-wiki_repositories', JSON.stringify(data.repositories));
    if (data.lastUpdated) {
      localStorage.setItem('github-stars-wiki_last_updated', data.lastUpdated);
    }

    return {
      imported: data.repositories.length,
      success: true
    };
  }, []);

  return {
    repositories,
    isLoading,
    error,
    progress,
    lastUpdated,
    fetchRepositories,
    refreshRepository,
    clearCache,
    exportData,
    importData,
    setApiKey
  };
}

/**
 * Hook for repository statistics
 */
export function useRepositoryStats(repositories) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!repositories || repositories.length === 0) {
      setStats(null);
      return;
    }

    const analyzer = new RepoAnalyzer();
    const repositoryStats = analyzer.getStatistics(repositories);
    setStats(repositoryStats);
  }, [repositories]);

  return stats;
}