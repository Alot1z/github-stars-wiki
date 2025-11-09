// GitHub scraping utility for token-less data collection
export class GitHubScraper {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  async getUserStars(username, page = 1, perPage = 30) {
    const cacheKey = `stars-${username}-${page}`;
    
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey);
      if (Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }
    }

    try {
      // Method 1: GitHub Public API (limited but reliable)
      const apiData = await this.fetchPublicAPI(username, page, perPage);
      if (apiData.length > 0) {
        this.cache.set(cacheKey, { data: apiData, timestamp: Date.now() });
        return apiData;
      }

      // Method 2: GitHub Pages scraping (if API fails)
      const scrapedData = await this.scrapeGitHubStars(username, page);
      this.cache.set(cacheKey, { data: scrapedData, timestamp: Date.now() });
      return scrapedData;

    } catch (error) {
      console.error('Failed to fetch stars:', error);
      return [];
    }
  }

  async fetchPublicAPI(username, page = 1, perPage = 30) {
    try {
      const response = await fetch(
        `https://api.github.com/users/${username}/starred?per_page=${perPage}&page=${page}&sort=updated&direction=desc`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'GitHub-Stars-Wiki'
          }
        }
      );

      if (!response.ok) {
        if (response.status === 403) {
          // Rate limited
          console.warn('GitHub API rate limited. Falling back to scraping.');
          return [];
        }
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const data = await response.json();
      return this.transformAPIData(data);
    } catch (error) {
      console.error('GitHub API fetch failed:', error);
      return [];
    }
  }

  async scrapeGitHubStars(username, page = 1) {
    try {
      // GitHub's public stars page
      const starsPageUrl = `https://github.com/${username}?tab=stars&page=${page}`;
      
      // We'll use a CORS proxy for demonstration
      // In production, you'd need a proper proxy or backend
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(starsPageUrl)}`;
      
      const response = await fetch(proxyUrl);
      if (!response.ok) {
        throw new Error(`Scraping failed: ${response.status}`);
      }

      const html = await response.text();
      return this.parseStarsPage(html, username);
    } catch (error) {
      console.error('Scraping failed:', error);
      // Return demo data as fallback
      return this.getDemoData(username);
    }
  }

  parseStarsPage(html, username) {
    // Parse the GitHub stars page HTML
    // This is a simplified parser - in reality, GitHub's HTML is complex
    const repositories = [];
    
    try {
      // Create a DOM parser (if available in browser context)
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      // Find repository elements (simplified selector)
      const repoElements = doc.querySelectorAll('.col-12.d-block.width-full.py-4.border-bottom');
      
      repoElements.forEach((element, index) => {
        try {
          const repo = this.parseRepositoryElement(element, username);
          if (repo) {
            repositories.push(repo);
          }
        } catch (err) {
          console.warn(`Failed to parse repository ${index}:`, err);
        }
      });

      return repositories;
    } catch (error) {
      console.error('HTML parsing failed:', error);
      return this.getDemoData(username);
    }
  }

  parseRepositoryElement(element, username) {
    try {
      const titleElement = element.querySelector('h3 a');
      const descriptionElement = element.querySelector('p.col-9');
      const languageElement = element.querySelector('[itemprop="programmingLanguage"]');
      const starsElement = element.querySelector('a[href$="/stargazers"]');
      const forksElement = element.querySelector('a[href$="/network/members"]');
      
      if (!titleElement) return null;

      const repoName = titleElement.textContent.trim();
      const repoUrl = titleElement.href;
      const description = descriptionElement ? descriptionElement.textContent.trim() : '';
      const language = languageElement ? languageElement.textContent.trim() : '';
      const stars = starsElement ? this.parseNumber(starsElement.textContent) : 0;
      const forks = forksElement ? this.parseNumber(forksElement.textContent) : 0;

      // Extract owner and repo name from URL
      const urlMatch = repoUrl.match(/github\.com\/([^\/]+)\/([^\/\?]+)/);
      if (!urlMatch) return null;

      const owner = urlMatch[1];
      const repo = urlMatch[2];

      return {
        id: `${owner}-${repo}`,
        name: repo,
        full_name: `${owner}/${repo}`,
        description: description,
        html_url: repoUrl,
        stargazers_count: stars,
        forks_count: forks,
        language: language,
        owner: {
          login: owner,
          html_url: `https://github.com/${owner}`
        },
        starred_by: username,
        starred_at: new Date().toISOString(),
        topics: [],
        license: null,
        created_at: null,
        updated_at: null,
        source: 'scraped'
      };
    } catch (error) {
      console.error('Failed to parse repository element:', error);
      return null;
    }
  }

  parseNumber(text) {
    const match = text.match(/[\d,.]+/);
    if (!match) return 0;
    return parseInt(match[0].replace(/,/g, ''), 10) || 0;
  }

  transformAPIData(apiData) {
    return apiData.map(repo => ({
      ...repo,
      starred_by: repo.starred_by || 'unknown',
      starred_at: repo.starred_at || new Date().toISOString(),
      source: 'api'
    }));
  }

  getDemoData(username) {
    // Fallback demo data when scraping fails
    return [
      {
        id: 'demo-repo-1',
        name: 'awesome-project',
        full_name: `${username}/awesome-project`,
        description: 'A demonstration of GitHub Stars Wiki functionality',
        html_url: `https://github.com/${username}/awesome-project`,
        stargazers_count: 1234,
        forks_count: 567,
        language: 'JavaScript',
        owner: {
          login: username,
          html_url: `https://github.com/${username}`
        },
        starred_by: username,
        starred_at: new Date().toISOString(),
        topics: ['demo', 'github-stars-wiki'],
        license: { key: 'mit' },
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        source: 'demo'
      }
    ];
  }

  async getRepositoryDetails(owner, repo) {
    const cacheKey = `repo-${owner}-${repo}`;
    
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey);
      if (Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }
    }

    try {
      // Try GitHub API first
      const response = await fetch(
        `https://api.github.com/repos/${owner}/${repo}`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'GitHub-Stars-Wiki'
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        const details = {
          ...data,
          source: 'api'
        };
        this.cache.set(cacheKey, { data: details, timestamp: Date.now() });
        return details;
      }
    } catch (error) {
      console.error('Failed to fetch repository details:', error);
    }

    // Fallback to demo data
    const demoDetails = {
      id: `${owner}-${repo}`,
      name: repo,
      full_name: `${owner}/${repo}`,
      description: 'Repository details unavailable',
      html_url: `https://github.com/${owner}/${repo}`,
      stargazers_count: 0,
      forks_count: 0,
      language: 'Unknown',
      owner: { login: owner, html_url: `https://github.com/${owner}` },
      topics: [],
      license: null,
      created_at: null,
      updated_at: null,
      source: 'demo'
    };

    this.cache.set(cacheKey, { data: demoDetails, timestamp: Date.now() });
    return demoDetails;
  }

  async searchRepositories(query, language = '', sort = 'stars') {
    try {
      const response = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}+language:${encodeURIComponent(language)}&sort=${sort}&order=desc&per_page=20`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'GitHub-Stars-Wiki'
          }
        }
      );

      if (!response.ok) {
        throw new Error(`Search failed: ${response.status}`);
      }

      const data = await response.json();
      return data.items.map(repo => ({
        ...repo,
        source: 'search'
      }));
    } catch (error) {
      console.error('Repository search failed:', error);
      return [];
    }
  }

  async getUserProfile(username) {
    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'GitHub-Stars-Wiki'
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        return {
          login: data.login,
          name: data.name,
          bio: data.bio,
          location: data.location,
          blog: data.blog,
          company: data.company,
          followers: data.followers,
          following: data.following,
          public_repos: data.public_repos,
          created_at: data.created_at,
          updated_at: data.updated_at,
          avatar_url: data.avatar_url,
          html_url: data.html_url
        };
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }

    // Fallback profile
    return {
      login: username,
      name: username,
      bio: 'GitHub user profile',
      location: 'Unknown',
      blog: '',
      company: '',
      followers: 0,
      following: 0,
      public_repos: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      avatar_url: `https://github.com/${username}.png`,
      html_url: `https://github.com/${username}`
    };
  }

  clearCache() {
    this.cache.clear();
  }

  getCacheStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}

export default GitHubScraper;