import React from 'react';
import { Github, Star, CheckCircle } from 'lucide-react';

function LoadingProgress({ progress }) {
  const getProgressPercentage = () => {
    if (!progress.total) return 0;
    return Math.min((progress.loaded / progress.total) * 100, 100);
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <div className="animate-pulse">
              <Github className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              {progress.message || 'Loading...'}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {progress.loaded} repositories loaded
              {progress.total && ` of ${progress.total}`}
            </p>
          </div>
        </div>
        
        {progress.total && progress.loaded >= progress.total && (
          <div className="flex items-center text-green-600 dark:text-green-400">
            <CheckCircle className="h-5 w-5 mr-2" />
            Complete!
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {progress.total && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          <div className="mt-2 text-right text-sm text-gray-500 dark:text-gray-400">
            {Math.round(getProgressPercentage())}%
          </div>
        </div>
      )}

      {/* Loading Animation */}
      {!progress.total && (
        <div className="flex justify-center space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full animate-pulse"
              style={{
                animationDelay: `${i * 0.15}s`,
                animationDuration: '1.5s'
              }}
            ></div>
          ))}
        </div>
      )}

      {/* Tips */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Star className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800 dark:text-blue-200">
            <p className="font-medium mb-1">Pro Tip:</p>
            <p>
              This process may take a few minutes if you have many starred repositories. 
              The data will be cached locally for instant access next time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingProgress;