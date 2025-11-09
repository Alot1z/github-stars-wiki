/**
 * GitHub API Client for Local Use
 * Handles API calls to fetch starred repositories
 * All data is processed client-side - no server storage
 */

class GitHubAPIClient {
  constructor() {
    this.apiBase = 'https://api.github.com';
    this.apiKey = null;
    this.cache = new Map();
    this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
  }

  /**
   * Set GitHub API token for authenticated requests
   * @param {string} token - GitHub Personal Access Token
   */
  setApiKey(token) {
    this.apiKey = token;
    this.clearCache();
  }

  /**
   * Check if API key is configured
   */
  hasApiKey() {
    return !!this.apiKey;
  }

  /**
   * Get cached data or fetch fresh data
   */
  async getCachedOrFetch(key, fetcher) {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      return cached.data;
    }

    const data = await fetcher();
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
    return data;
  }

  clearCache() {
    this.cache.clear();
  }

  /**
   * Make authenticated API request
   */
  async apiRequest(endpoint, options = {}) {
    const url = `${this.apiBase}${endpoint}`;
    const headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'GitHub-Stars-Wiki-Local',
      ...options.headers
    };

    if (this.apiKey) {
      headers['Authorization'] = `token ${this.apiKey}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      if (response.status === 401) {
        throw new Error('Invalid or expired GitHub token. Please check your API key.');
      }

      if (response.status === 403) {
        throw new Error('API rate limit exceeded. Please try again later or use authenticated requests.');
      }

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Network error. Please check your internet connection.');
      }
      throw error;
    }
  }

  /**
   * Get user's starred repositories
   * @param {number} page - Page number for pagination
   * @param {number} perPage - Items per page (max 100)
   */
  async getStarredRepos(page = 1, perPage = 100) {
    return this.getCachedOrFetch(
      `starred_${page}_${perPage}`,
      () => this.apiRequest(`/user/starred?page=${page}&per_page=${perPage}&sort=updated&direction=desc`)
    );
  }

  /**
   * Get repository details including languages and topics
   */
  async getRepoDetails(owner, repo) {
    const cacheKey = `repo_${owner}_${repo}`;
    return this.getCachedOrFetch(cacheKey, async () => {
      const [details, languages, topics] = await Promise.all([
        this.apiRequest(`/repos/${owner}/${repo}`),
        this.apiRequest(`/repos/${owner}/${repo}/languages`),
        this.apiRequest(`/repos/${owner}/${repo}/topics`).catch(() => ({ names: [] }))
      ]);

      return {
        ...details,
        languages: Object.keys(languages),
        topics: topics.names || []
      };
    });
  }

  /**
   * Get all starred repositories (handles pagination automatically)
   */
  async getAllStarredRepos(onProgress) {
    if (!this.hasApiKey()) {
      throw new Error('GitHub API key is required. Please set your token first.');
    }

    const allRepos = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      try {
        const repos = await this.getStarredRepos(page, 100);
        
        if (repos.length === 0) {
          hasMore = false;
        } else {
          allRepos.push(...repos);
          page++;
          
          if (onProgress) {
            onProgress({
              loaded: allRepos.length,
              page: page - 1,
              isLastPage: repos.length < 100
            });
          }
        }

        // Rate limiting protection
        if (hasMore) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      } catch (error) {
        if (error.message.includes('rate limit')) {
          hasMore = false;
          throw error;
        }
        throw error;
      }
    }

    return allRepos;
  }

  /**
   * Get user profile information
   */
  async getUserProfile() {
    if (!this.hasApiKey()) {
      throw new Error('GitHub API key is required to fetch user profile.');
    }

    return this.getCachedOrFetch('user_profile', () => 
      this.apiRequest('/user')
    );
  }

  /**
   * Search repositories (alternative to stars for discovery)
   */
  async searchRepos(query, sort = 'stars', order = 'desc') {
    return this.getCachedOrFetch(
      `search_${query}_${sort}_${order}`,
      () => this.apiRequest(`/search/repositories?q=${encodeURIComponent(query)}&sort=${sort}&order=${order}`)
    );
  }
}

export default GitHubAPIClient;