import React, { useState } from 'react';
import { Brain, TrendingUp, BookOpen, Target, Lightbulb, ChevronDown, ChevronUp, Star, GitBranch, Users, Calendar } from 'lucide-react';

const AIInsightsPanel = ({ repository, aiAnalysis, onAnalyze, isAnalyzing }) => {
  const [expandedSections, setExpandedSections] = useState(new Set(['summary']));

  const toggleSection = (section) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const InsightSection = ({ id, title, icon: Icon, children, defaultExpanded = false }) => {
    const isExpanded = expandedSections.has(id);
    
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <button
          onClick={() => toggleSection(id)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <Icon className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>
        
        {isExpanded && (
          <div className="px-6 pb-4 border-t border-gray-200 dark:border-gray-700">
            {children}
          </div>
        )}
      </div>
    );
  };

  const MetricCard = ({ icon: Icon, label, value, color = 'blue' }) => (
    <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <Icon className={`w-5 h-5 text-${color}-500`} />
      <div>
        <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
        <p className="font-semibold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );

  const RecommendationBadge = ({ text, type = 'default' }) => {
    const colors = {
      default: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      learning: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      important: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };

    return (
      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${colors[type]}`}>
        {text}
      </span>
    );
  };

  const LearningPath = ({ step, title, description, difficulty }) => (
    <div className="flex space-x-4">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          {step}
        </div>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{description}</p>
        <div className="mt-2">
          <RecommendationBadge 
            text={difficulty} 
            type={difficulty === 'Beginner' ? 'learning' : difficulty === 'Advanced' ? 'warning' : 'default'} 
          />
        </div>
      </div>
    </div>
  );

  const SimilarProject = ({ project }) => (
    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{project.name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{project.description}</p>
          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
            <span className="flex items-center">
              <Star className="w-4 h-4 mr-1" />
              {project.stars}
            </span>
            <span className="flex items-center">
              <GitBranch className="w-4 h-4 mr-1" />
              {project.forks}
            </span>
            <span className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {project.language}
            </span>
          </div>
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-600"
        >
          View
        </a>
      </div>
    </div>
  );

  if (!aiAnalysis && !isAnalyzing) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center py-8">
          <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            AI Analysis Available
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Get detailed AI-powered insights about this repository
          </p>
          <button
            onClick={onAnalyze}
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors flex items-center mx-auto"
          >
            <Brain className="w-5 h-5 mr-2" />
            Analyze with AI
          </button>
        </div>
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            AI Analysis in Progress
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Our AI is analyzing this repository for you...
          </p>
        </div>
      </div>
    );
  }

  if (!aiAnalysis) return null;

  return (
    <div className="space-y-6">
      {/* AI Header */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Brain className="w-8 h-8" />
          <h2 className="text-2xl font-bold">AI-Powered Analysis</h2>
        </div>
        <p className="text-purple-100">
          Advanced insights generated by AI for {repository.full_name}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          icon={TrendingUp}
          label="Trend Score"
          value={aiAnalysis.TrendAnalysis?.score || 'N/A'}
          color="green"
        />
        <MetricCard
          icon={BookOpen}
          label="Learning Value"
          value={aiAnalysis.LearningValue?.level || 'N/A'}
          color="blue"
        />
        <MetricCard
          icon={Target}
          label="Use Case Score"
          value={aiAnalysis.UseCases?.score || 'N/A'}
          color="purple"
        />
      </div>

      {/* Summary Section */}
      <InsightSection id="summary" title="Executive Summary" icon={Lightbulb}>
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {aiAnalysis.Summary || 'No summary available.'}
          </p>
        </div>
        
        {aiAnalysis.TechnicalAssessment && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <MetricCard
              icon={GitBranch}
              label="Complexity"
              value={aiAnalysis.TechnicalAssessment.Complexity || 'N/A'}
              color="orange"
            />
            <MetricCard
              icon={Star}
              label="Popularity"
              value={aiAnalysis.TechnicalAssessment.Popularity || 'N/A'}
              color="yellow"
            />
            <MetricCard
              icon={Calendar}
              label="Activity"
              value={aiAnalysis.TechnicalAssessment.Activity || 'N/A'}
              color="green"
            />
            <MetricCard
              icon={Users}
              label="Community"
              value={aiAnalysis.Community?.Size || 'N/A'}
              color="blue"
            />
          </div>
        )}
      </InsightSection>

      {/* Use Cases Section */}
      <InsightSection id="usecases" title="Use Cases & Applications" icon={Target}>
        <div className="space-y-3">
          {(aiAnalysis.UseCases || []).map((useCase, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <p className="text-gray-700 dark:text-gray-300">{useCase}</p>
            </div>
          ))}
        </div>
      </InsightSection>

      {/* Learning Path Section */}
      <InsightSection id="learning" title="Learning Path" icon={BookOpen}>
        <div className="space-y-4">
          {aiAnalysis.LearningPath?.length ? (
            aiAnalysis.LearningPath.map((step, index) => (
              <LearningPath
                key={index}
                step={index + 1}
                title={step.title}
                description={step.description}
                difficulty={step.difficulty}
              />
            ))
          ) : aiAnalysis.LearningValue && (
            <div className="space-y-3">
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Key Learning Points:</strong>
              </p>
              {(Array.isArray(aiAnalysis.LearningValue) ? aiAnalysis.LearningValue : []).map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-gray-700 dark:text-gray-300">{point}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </InsightSection>

      {/* Similar Projects Section */}
      <InsightSection id="similar" title="Similar Projects & Alternatives" icon={GitBranch}>
        <div className="space-y-3">
          {(aiAnalysis.SimilarProjects || []).map((project, index) => (
            <SimilarProject key={index} project={project} />
          ))}
        </div>
      </InsightSection>

      {/* Recommendations Section */}
      <InsightSection id="recommendations" title="AI Recommendations" icon={Lightbulb}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(aiAnalysis.Recommendations || []).slice(0, 4).map((recommendation, index) => (
              <RecommendationBadge
                key={index}
                text={recommendation}
                type={index % 2 === 0 ? 'learning' : 'default'}
              />
            ))}
          </div>
          
          {aiAnalysis.Prerequisites && (
            <div className="mt-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Prerequisites</h4>
              <div className="space-y-2">
                {(Array.isArray(aiAnalysis.Prerequisites) ? aiAnalysis.Prerequisites : []).map((prereq, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">{prereq}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </InsightSection>

      {/* Trend Analysis Section */}
      <InsightSection id="trends" title="Trend Analysis" icon={TrendingUp}>
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {aiAnalysis.TrendAnalysis?.description || 'No trend analysis available.'}
          </p>
        </div>
      </InsightSection>
    </div>
  );
};

export default AIInsightsPanel;