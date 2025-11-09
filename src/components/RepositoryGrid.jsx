import React, { useState } from 'react';
import { Star, GitBranch, Eye, ExternalLink, Calendar, Tag, Code, TrendingUp, AlertCircle } from 'lucide-react';

function RepositoryGrid({ repositories, stats }) {
  const [sortOrder, setSortOrder] = useState('updated');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  if (!repositories || repositories.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No repositories found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {stats && stats.total > 0 
              ? "Try adjusting your filters to see more repositories."
              : "No starred repositories available. Try fetching your data first."}
          </p>
        </div>
      </div>
    );
  }

  const sortedRepositories = [...repositories].sort((a, b) => {
    switch (sortOrder) {
      case 'stars':
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      case 'updated':
        return new Date(b.updated_at) - new Date(a.updated_at);
      case 'created':
        return new Date(b.created_at) - new Date(a.created_at);
      case 'quality':
        return (b.qualityScore || 0) - (a.qualityScore || 0);
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const getQualityColor = (score) => {
    if (score >= 8) return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
    if (score >= 6) return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20';
    if (score >= 4) return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20';
    return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
  };

  const getComplexityColor = (level) => {
    switch (level) {
      case 'Beginner Friendly': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
      case 'Intermediate': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20';
      case 'Advanced': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const RepositoryCard = ({ repo }) => (
    <div className="github-card hover:shadow-lg transition-all duration-200 p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
            >
              {repo.name}
              <ExternalLink className="h-4 w-4 ml-1 flex-shrink-0" />
            </a>
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center">
              <Code className="h-4 w-4 mr-1" />
              {repo.language || 'Unknown'}
            </span>
            {repo.fork && (
              <span className="flex items-center text-purple-600 dark:text-purple-400">
                <GitBranch className="h-4 w-4 mr-1" />
                Fork
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      {repo.description && (
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2 flex-grow">
          {repo.description}
        </p>
      )}

      {/* Categories */}
      {repo.categories && repo.categories.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {repo.categories.slice(0, 3).map((category, index) => (
            <span
              key={index}
              className="github-badge bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
            >
              {category.category}
            </span>
          ))}
        </div>
      )}

      {/* Topics */}
      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {repo.topics.slice(0, 4).map((topic, index) => (
            <span
              key={index}
              className="github-badge bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {topic}
            </span>
          ))}
          {repo.topics.length > 4 && (
            <span className="github-badge bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
              +{repo.topics.length - 4}
            </span>
          )}
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4 text-sm">
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
          <Star className="h-4 w-4 text-yellow-500" />
          <span>{repo.stargazers_count || 0}</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
          <GitBranch className="h-4 w-4" />
          <span>{repo.forks_count || 0}</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
          <Eye className="h-4 w-4" />
          <span>{repo.watchers_count || 0}</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(repo.updated_at)}</span>
        </div>
      </div>

      {/* Quality and Complexity Badges */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(repo.qualityScore)}`}>
            <TrendingUp className="h-3 w-3 inline mr-1" />
            {repo.qualityScore}/10
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getComplexityColor(repo.complexityLevel)}`}>
            {repo.complexityLevel}
          </div>
        </div>
        
        {repo.license && (
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {repo.license.name}
          </span>
        )}
      </div>
    </div>
  );

  const RepositoryListItem = ({ repo }) => (
    <div className="github-card hover:shadow-lg transition-all duration-200 p-4 mb-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
              >
                {repo.name}
                <ExternalLink className="h-4 w-4 ml-1 flex-shrink-0" />
              </a>
            </h3>
            {repo.language && (
              <span className="github-badge bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {repo.language}
              </span>
            )}
            {repo.fork && (
              <span className="github-badge bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300">
                <GitBranch className="h-3 w-3 inline mr-1" />
                Fork
              </span>
            )}
          </div>

          {repo.description && (
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
              {repo.description}
            </p>
          )}

          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center">
              <Star className="h-4 w-4 mr-1 text-yellow-500" />
              {repo.stargazers_count || 0}
            </span>
            <span className="flex items-center">
              <GitBranch className="h-4 w-4 mr-1" />
              {repo.forks_count || 0}
            </span>
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              Updated {formatDate(repo.updated_at)}
            </span>
          </div>

          {repo.categories && repo.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {repo.categories.slice(0, 4).map((category, index) => (
                <span
                  key={index}
                  className="github-badge bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                >
                  {category.category}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end space-y-2 ml-4">
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getQualityColor(repo.qualityScore)}`}>
            <TrendingUp className="h-3 w-3 inline mr-1" />
            {repo.qualityScore}/10
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getComplexityColor(repo.complexityLevel)}`}>
            {repo.complexityLevel}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing {sortedRepositories.length} repositories
          </span>
          
          {/* Sort */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="updated">Recently Updated</option>
            <option value="stars">Most Stars</option>
            <option value="quality">Quality Score</option>
            <option value="created">Recently Created</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>

        {/* View Mode */}
        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              viewMode === 'list'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {/* Repository Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedRepositories.map(repo => (
            <RepositoryCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <div>
          {sortedRepositories.map(repo => (
            <RepositoryListItem key={repo.id} repo={repo} />
          ))}
        </div>
      )}
    </div>
  );
}

export default RepositoryGrid;