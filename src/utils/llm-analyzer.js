// LLM-powered repository analyzer
export class LLMAnalyzer {
  constructor(provider, apiKey) {
    this.provider = provider;
    this.apiKey = apiKey;
    this.baseURLs = {
      openai: 'https://api.openai.com/v1',
      claude: 'https://api.anthropic.com/v1',
      local: 'http://localhost:11434', // Ollama
      goose: 'http://localhost:8080',
      cursor: 'http://localhost:3000'
    };
  }

  async analyzeRepository(repoData, userName) {
    const prompt = this.createAnalysisPrompt(repoData, userName);
    
    switch (this.provider) {
      case 'openai':
        return await this.analyzeWithOpenAI(prompt);
      case 'claude':
        return await this.analyzeWithClaude(prompt);
      case 'local':
        return await this.analyzeWithLocal(prompt);
      case 'goose':
        return await this.analyzeWithGoose(prompt);
      default:
        return await this.analyzeWithBasicLogic(repoData);
    }
  }

  createAnalysisPrompt(repoData, userName) {
    return `Analyze this GitHub repository and provide detailed insights:

Repository: ${repoData.name}
Description: ${repoData.description || 'No description'}
Language: ${repoData.language || 'Unknown'}
Stars: ${repoData.stargazers_count}
Forks: ${repoData.forks_count}
Topics: ${repoData.topics?.join(', ') || 'None'}
Updated: ${repoData.updated_at}
Created: ${repoData.created_at}
Owner: ${repoData.owner?.login || 'Unknown'}
URL: ${repoData.html_url}

User's Stars Context: This repository is starred by ${userName}

Provide a comprehensive analysis including:
1. **Summary**: What this repository does and why it's important
2. **Technical Assessment**: Code quality, architecture, complexity
3. **Use Cases**: Who should use this and for what
4. **Learning Value**: What developers can learn from this project
5. **Similar Projects**: Related or competing repositories
6. **Trend Analysis**: Current relevance and future potential
7. **Community**: Activity level, maintenance, contribution ease
8. **Recommendations**: Who should star this and why
9. **Prerequisites**: Skills needed to contribute/use this
10. **Integration**: How it fits with other technologies

Format as JSON with the above sections as keys. Be specific and actionable.`;
  }

  async analyzeWithOpenAI(prompt) {
    try {
      const response = await fetch(`${this.baseURLs.openai}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: 'You are an expert software engineer and technology analyst. Provide detailed, technical analysis of GitHub repositories.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        })
      });

      const data = await response.json();
      return JSON.parse(data.choices[0].message.content);
    } catch (error) {
      console.error('OpenAI analysis failed:', error);
      return null;
    }
  }

  async analyzeWithClaude(prompt) {
    try {
      const response = await fetch(`${this.baseURLs.claude}/messages`, {
        method: 'POST',
        headers: {
          'x-api-key': this.apiKey,
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-sonnet-20240229',
          max_tokens: 2000,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      });

      const data = await response.json();
      return JSON.parse(data.content[0].text);
    } catch (error) {
      console.error('Claude analysis failed:', error);
      return null;
    }
  }

  async analyzeWithLocal(prompt) {
    try {
      // Ollama integration
      const response = await fetch(`${this.baseURLs.local}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama2', // or whatever model is available
          prompt: prompt,
          stream: false
        })
      });

      const data = await response.json();
      try {
        return JSON.parse(data.response);
      } catch {
        // Fallback to structured analysis
        return this.parseTextResponse(data.response);
      }
    } catch (error) {
      console.error('Local LLM analysis failed:', error);
      return null;
    }
  }

  async analyzeWithGoose(prompt) {
    try {
      // Goose CLI integration
      const response = await fetch(`${this.baseURLs.goose}/api/analyze`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt,
          context: 'github-repository-analysis'
        })
      });

      return await response.json();
    } catch (error) {
      console.error('Goose analysis failed:', error);
      return null;
    }
  }

  async analyzeWithBasicLogic(repoData) {
    // Fallback analysis without LLM
    const language = repoData.language || 'Unknown';
    const stars = repoData.stargazers_count || 0;
    const forks = repoData.forks_count || 0;
    const age = this.calculateAge(repoData.created_at);
    const lastUpdate = this.calculateDaysSince(repoData.updated_at);

    return {
      Summary: `${repoData.name} is a ${language.toLowerCase()} repository with ${stars} stars and ${forks} forks. ${repoData.description || 'No description provided.'}`,
      TechnicalAssessment: {
        Complexity: this.assessComplexity(stars, forks, language),
        Popularity: this.assessPopularity(stars, forks),
        Activity: this.assessActivity(lastUpdate),
        Age: `${age} years old`
      },
      UseCases: this.generateUseCases(language, repoData.description),
      LearningValue: this.generateLearningPoints(language, repoData),
      SimilarProjects: this.findSimilarProjects(repoData),
      TrendAnalysis: this.analyzeTrends(language, stars, lastUpdate),
      Community: this.assessCommunity(stars, forks, lastUpdate),
      Recommendations: this.generateRecommendations(repoData),
      Prerequisites: this.generatePrerequisites(language),
      Integration: this.analyzeIntegration(language, repoData.topics)
    };
  }

  assessComplexity(stars, forks, language) {
    if (stars > 10000 || forks > 1000) return 'High';
    if (stars > 1000 || forks > 100) return 'Medium';
    return 'Low';
  }

  assessPopularity(stars, forks) {
    if (stars > 50000) return 'Very High';
    if (stars > 10000) return 'High';
    if (stars > 1000) return 'Medium';
    return 'Low';
  }

  assessActivity(daysSinceUpdate) {
    if (daysSinceUpdate < 30) return 'Very Active';
    if (daysSinceUpdate < 90) return 'Active';
    if (daysSinceUpdate < 365) return 'Moderate';
    return 'Inactive';
  }

  calculateAge(createdAt) {
    return Math.floor((Date.now() - new Date(createdAt)) / (365.25 * 24 * 60 * 60 * 1000));
  }

  calculateDaysSince(dateString) {
    return Math.floor((Date.now() - new Date(dateString)) / (24 * 60 * 60 * 1000));
  }

  generateUseCases(language, description) {
    const useCases = {
      'JavaScript': ['Web Development', 'Node.js Applications', 'Frontend Libraries', 'API Development'],
      'Python': ['Data Science', 'Machine Learning', 'Web Development', 'Automation', 'Scientific Computing'],
      'TypeScript': ['Type-safe JavaScript', 'Large-scale Applications', 'Enterprise Development'],
      'React': ['User Interfaces', 'Single Page Applications', 'Component Libraries'],
      'Vue': ['Progressive Web Apps', 'Interactive UIs', 'Component Development'],
      'Java': ['Enterprise Applications', 'Android Development', 'Backend Systems'],
      'Go': ['Microservices', 'Cloud Infrastructure', 'Systems Programming'],
      'Rust': ['Systems Programming', 'Performance-critical Applications', 'WebAssembly'],
      'C++': ['Game Development', 'High-performance Computing', 'Embedded Systems'],
      'HTML': ['Web Structure', 'Templates', 'Static Sites'],
      'CSS': ['Styling', 'Design Systems', 'Animation'],
    };

    return useCases[language] || ['General Development', 'Learning Projects'];
  }

  generateLearningPoints(language, repoData) {
    const points = {
      'JavaScript': ['Modern ES6+ syntax', 'Async programming', 'DOM manipulation', 'Module systems'],
      'Python': ['Clean code principles', 'Type hints', 'Decorators', 'Package management'],
      'TypeScript': ['Type safety', 'Generic programming', 'Advanced types', 'TSX'],
      'React': ['Component lifecycle', 'Hooks patterns', 'State management', 'Performance optimization'],
    };

    return points[language] || ['Best practices', 'Version control', 'Testing', 'Documentation'];
  }

  findSimilarProjects(repoData) {
    // Basic similarity based on language and topics
    const language = repoData.language;
    const topics = repoData.topics || [];
    
    // This would ideally use a more sophisticated algorithm
    return [
      `Other ${language} projects`,
      `Similar tools in the ${topics[0] || 'development'} space`,
      `Alternative implementations`
    ];
  }

  analyzeTrends(language, stars, lastUpdate) {
    const trendMap = {
      'JavaScript': 'Mature but evolving with ES6+ and frameworks',
      'Python': 'Growing rapidly, especially in AI/ML',
      'TypeScript': 'Strong upward trend in enterprise',
      'Rust': 'Emerging technology with high growth',
      'Go': 'Stable growth in cloud/infrastructure',
    };

    return trendMap[language] || 'Steady community adoption';
  }

  assessCommunity(stars, forks, daysSinceUpdate) {
    const activity = this.assessActivity(daysSinceUpdate);
    const popularity = this.assessPopularity(stars, forks);
    
    return {
      Size: popularity,
      Activity: activity,
      Engagement: forks > 0 ? 'High' : 'Moderate',
      Maintenance: daysSinceUpdate < 90 ? 'Active' : 'Needs attention'
    };
  }

  generateRecommendations(repoData) {
    const language = repoData.language;
    const stars = repoData.stargazers_count;
    
    const recommendations = [];
    
    if (stars > 1000) {
      recommendations.push('Highly regarded by the community');
    }
    
    if (language) {
      recommendations.push(`Great for learning ${language}`);
      recommendations.push(`Adds value to ${language} developers`);
    }
    
    return recommendations;
  }

  generatePrerequisites(language) {
    const prereqs = {
      'JavaScript': ['Basic programming concepts', 'HTML/CSS knowledge'],
      'Python': ['Programming fundamentals', 'Basic mathematics'],
      'TypeScript': ['JavaScript knowledge', 'Basic type theory'],
      'React': ['JavaScript ES6+', 'Component-based thinking'],
    };

    return prereqs[language] || ['Programming fundamentals', 'Problem-solving skills'];
  }

  analyzeIntegration(language, topics) {
    return {
      'Ecosystem': `Part of the ${language} ecosystem`,
      'Tools': `Works well with ${language} development tools`,
      'Community': 'Active community support available'
    };
  }

  parseTextResponse(text) {
    // Basic text parsing for local LLM responses
    return {
      Summary: text.substring(0, 500),
      TechnicalAssessment: 'Basic analysis based on text response',
      UseCases: ['General development'],
      LearningValue: ['Educational content'],
      SimilarProjects: ['Related projects'],
      TrendAnalysis: 'Manual analysis required',
      Community: 'Community assessment',
      Recommendations: ['Recommended for learning'],
      Prerequisites: ['Basic knowledge'],
      Integration: 'Integration analysis'
    };
  }
}

export default LLMAnalyzer;