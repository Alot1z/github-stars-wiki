/**
 * Repository Analysis Utilities
 * Categorizes, scores, and analyzes GitHub repositories
 */

class RepoAnalyzer {
  constructor() {
    this.categories = {
      'AI/ML': ['machine learning', 'artificial intelligence', 'deep learning', 'neural network', 'tensorflow', 'pytorch', 'ai', 'ml', 'nlp', 'computer vision', 'llm', 'gpt', 'chatbot'],
      'Web Development': ['react', 'vue', 'angular', 'nodejs', 'javascript', 'typescript', 'frontend', 'backend', 'web', 'html', 'css', 'nextjs', 'express', 'api'],
      'Mobile Development': ['react native', 'flutter', 'ios', 'android', 'mobile', 'swift', 'kotlin', 'cordova', 'ionic'],
      'Data Science': ['data', 'analytics', 'visualization', 'pandas', 'numpy', 'jupyter', 'statistics', 'dashboards', 'charts', 'plotting'],
      'DevOps/Tools': ['docker', 'kubernetes', 'ci/cd', 'deployment', 'automation', 'tool', 'cli', 'scripts', 'utilities', 'devops'],
      'Security': ['security', 'cryptography', 'encryption', 'authentication', 'vulnerability', 'penetration', 'hacking', 'cybersecurity'],
      'Database': ['database', 'sql', 'nosql', 'mongodb', 'postgresql', 'mysql', 'redis', 'elasticsearch', 'orm'],
      'Game Development': ['game', 'unity', 'unreal', 'gaming', '3d', 'graphics', 'animation', 'physics'],
      'Blockchain/Web3': ['blockchain', 'cryptocurrency', 'bitcoin', 'ethereum', 'web3', 'nft', 'defi', 'smart contracts'],
      'System/OS': ['linux', 'windows', 'macos', 'kernel', 'operating system', 'system', 'embedded', 'iot'],
      'Testing': ['testing', 'test', 'unit test', 'integration test', 'e2e', 'automation testing', 'jest', 'cypress', 'selenium'],
      'Documentation': ['documentation', 'docs', 'wiki', 'markdown', 'guide', 'tutorial'],
      'Framework/Library': ['framework', 'library', 'sdk', 'package', 'component', 'module'],
      'UI/UX': ['ui', 'ux', 'design', 'components', 'theme', 'styling', 'css', 'sass', 'tailwind'],
      'Productivity': ['productivity', 'todo', 'note', 'calendar', 'task', 'management', 'workflow']
    };

    this.languageCategories = {
      'Python': ['AI/ML', 'Data Science', 'Web Development', 'DevOps/Tools', 'Testing'],
      'JavaScript': ['Web Development', 'UI/UX', 'Mobile Development', 'Framework/Library'],
      'TypeScript': ['Web Development', 'Framework/Library', 'UI/UX'],
      'Java': ['Web Development', 'Mobile Development', 'System/OS', 'Enterprise'],
      'C#': ['Web Development', 'Game Development', 'Enterprise', 'Desktop'],
      'C++': ['Game Development', 'System/OS', 'Performance', 'Desktop'],
      'Go': ['DevOps/Tools', 'System/OS', 'Web Development', 'CLI'],
      'Rust': ['System/OS', 'Performance', 'Security', 'Web Assembly'],
      'Ruby': ['Web Development', 'DevOps/Tools'],
      'PHP': ['Web Development', 'CMS'],
      'Swift': ['Mobile Development', 'iOS'],
      'Kotlin': ['Mobile Development', 'Android', 'Web Development'],
      'Shell': ['DevOps/Tools', 'System/OS', 'Automation'],
      'HTML/CSS': ['Web Development', 'UI/UX'],
      'Vue': ['Web Development', 'UI/UX'],
      'React': ['Web Development', 'UI/UX', 'Mobile Development']
    };
  }

  /**
   * Categorize a repository based on its content
   */
  categorizeRepository(repo) {
    const text = [
      repo.name || '',
      repo.description || '',
      ...(repo.topics || []),
      ...(repo.languages || []),
      repo.language || ''
    ].join(' ').toLowerCase();

    const categoryScores = {};

    // Score each category
    Object.entries(this.categories).forEach(([category, keywords]) => {
      let score = 0;
      keywords.forEach(keyword => {
        if (text.includes(keyword.toLowerCase())) {
          score += 1;
        }
      });
      
      // Boost score based on language
      if (repo.language && this.languageCategories[repo.language]) {
        if (this.languageCategories[repo.language].includes(category)) {
          score += 2;
        }
      }

      if (score > 0) {
        categoryScores[category] = score;
      }
    });

    // Return top categories
    const sortedCategories = Object.entries(categoryScores)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([category, score]) => ({ category, score }));

    return sortedCategories.length > 0 ? sortedCategories : [{ category: 'Other', score: 1 }];
  }

  /**
   * Calculate quality score for a repository (1-10)
   */
  calculateQualityScore(repo) {
    let score = 5; // Base score

    // Stars impact (logarithmic scale)
    if (repo.stargazers_count > 0) {
      score += Math.min(3, Math.log10(repo.stargazers_count));
    }

    // Recent activity
    const lastUpdate = new Date(repo.updated_at);
    const daysSinceUpdate = (Date.now() - lastUpdate) / (1000 * 60 * 60 * 24);
    
    if (daysSinceUpdate < 30) score += 1.5;
    else if (daysSinceUpdate < 90) score += 1;
    else if (daysSinceUpdate < 365) score += 0.5;
    else if (daysSinceUpdate > 730) score -= 1;

    // Repository size (indicates substantial content)
    if (repo.size > 1000) score += 0.5;
    else if (repo.size < 10) score -= 0.5;

    // Has description
    if (repo.description && repo.description.length > 20) score += 0.5;

    // Has topics
    if (repo.topics && repo.topics.length > 0) score += 0.3;

    // Has README (indirect check via topics and description)
    if (repo.topics && repo.topics.length > 2) score += 0.2;

    // Issues and PRs activity
    if (repo.open_issues_count > 0) score += 0.2;

    // Has website
    if (repo.homepage) score += 0.2;

    // License presence
    if (repo.license) score += 0.3;

    // Fork vs Original (slight preference for original)
    if (!repo.fork) score += 0.2;

    // Clamp to 1-10 range
    return Math.max(1, Math.min(10, Math.round(score * 10) / 10));
  }

  /**
   * Determine complexity level
   */
  getComplexityLevel(repo) {
    const factors = {
      size: repo.size || 0,
      stars: repo.stargazers_count || 0,
      issues: repo.open_issues_count || 0,
      forks: repo.forks_count || 0,
      languageCount: (repo.languages || []).length,
      topicCount: (repo.topics || []).length
    };

    let score = 0;

    // Size factor
    if (factors.size > 10000) score += 3;
    else if (factors.size > 1000) score += 2;
    else if (factors.size > 100) score += 1;

    // Popularity factor
    if (factors.stars > 1000) score += 2;
    else if (factors.stars > 100) score += 1;

    // Community activity
    if (factors.issues > 50) score += 2;
    else if (factors.issues > 10) score += 1;

    // Forks indicate complexity
    if (factors.forks > 100) score += 1;

    // Language diversity
    if (factors.languageCount > 5) score += 2;
    else if (factors.languageCount > 2) score += 1;

    if (score >= 6) return 'Advanced';
    if (score >= 3) return 'Intermediate';
    return 'Beginner Friendly';
  }

  /**
   * Extract key metrics from repository
   */
  extractMetrics(repo) {
    return {
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      issues: repo.open_issues_count || 0,
      watchers: repo.watchers_count || 0,
      size: repo.size || 0,
      language: repo.language || 'Unknown',
      languages: repo.languages || [],
      topics: repo.topics || [],
      license: repo.license?.name || 'No License',
      created: repo.created_at,
      updated: repo.updated_at,
      pushed: repo.pushed_at,
      isFork: repo.fork || false,
      hasHomepage: !!repo.homepage,
      hasIssues: repo.has_issues || false,
      hasWiki: repo.has_wiki || false,
      hasPages: repo.has_pages || false,
      defaultBranch: repo.default_branch || 'main'
    };
  }

  /**
   * Analyze a collection of repositories
   */
  analyzeRepositories(repositories) {
    return repositories.map(repo => ({
      ...repo,
      categories: this.categorizeRepository(repo),
      qualityScore: this.calculateQualityScore(repo),
      complexityLevel: this.getComplexityLevel(repo),
      metrics: this.extractMetrics(repo)
    }));
  }

  /**
   * Get statistics for a collection of repositories
   */
  getStatistics(repositories) {
    const stats = {
      total: repositories.length,
      languages: {},
      categories: {},
      qualityScores: { excellent: 0, good: 0, average: 0, poor: 0 },
      complexityLevels: { 'Beginner Friendly': 0, 'Intermediate': 0, 'Advanced': 0 },
      totalStars: 0,
      totalForks: 0,
      lastUpdated: null
    };

    repositories.forEach(repo => {
      // Languages
      if (repo.language) {
        stats.languages[repo.language] = (stats.languages[repo.language] || 0) + 1;
      }

      // Categories
      if (repo.categories && repo.categories.length > 0) {
        const primaryCategory = repo.categories[0].category;
        stats.categories[primaryCategory] = (stats.categories[primaryCategory] || 0) + 1;
      }

      // Quality scores
      const score = repo.qualityScore || 0;
      if (score >= 8) stats.qualityScores.excellent++;
      else if (score >= 6) stats.qualityScores.good++;
      else if (score >= 4) stats.qualityScores.average++;
      else stats.qualityScores.poor++;

      // Complexity levels
      const level = repo.complexityLevel || 'Intermediate';
      stats.complexityLevels[level] = (stats.complexityLevels[level] || 0) + 1;

      // Totals
      stats.totalStars += repo.stargazers_count || 0;
      stats.totalForks += repo.forks_count || 0;

      // Most recent update
      const updated = new Date(repo.updated_at);
      if (!stats.lastUpdated || updated > stats.lastUpdated) {
        stats.lastUpdated = updated;
      }
    });

    return stats;
  }
}

export default RepoAnalyzer;