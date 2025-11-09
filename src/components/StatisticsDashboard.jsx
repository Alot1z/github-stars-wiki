import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { Star, GitBranch, TrendingUp, Calendar, Code, Award, Activity, BarChart3 } from 'lucide-react';

function StatisticsDashboard({ repositories, stats }) {
  if (!repositories || repositories.length === 0) {
    return (
      <div className="text-center py-12">
        <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No data available
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Fetch your GitHub starred repositories to see statistics.
        </p>
      </div>
    );
  }

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#84cc16'];

  // Prepare language data for charts
  const languageData = Object.entries(stats.languages || {})
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([lang, count]) => ({ name: lang, value: count }));

  // Prepare category data for charts
  const categoryData = Object.entries(stats.categories || {})
    .sort(([,a], [,b]) => b - a)
    .slice(0, 8)
    .map(([cat, count]) => ({ name: cat, value: count }));

  // Quality score distribution
  const qualityData = [
    { name: 'Excellent (8-10)', value: stats.qualityScores?.excellent || 0, color: '#10b981' },
    { name: 'Good (6-8)', value: stats.qualityScores?.good || 0, color: '#3b82f6' },
    { name: 'Average (4-6)', value: stats.qualityScores?.average || 0, color: '#f59e0b' },
    { name: 'Poor (1-4)', value: stats.qualityScores?.poor || 0, color: '#ef4444' }
  ];

  // Complexity distribution
  const complexityData = [
    { name: 'Beginner Friendly', value: stats.complexityLevels?.['Beginner Friendly'] || 0, color: '#10b981' },
    { name: 'Intermediate', value: stats.complexityLevels?.Intermediate || 0, color: '#f59e0b' },
    { name: 'Advanced', value: stats.complexityLevels?.Advanced || 0, color: '#ef4444' }
  ];

  // Repository activity over time (last updated dates)
  const activityData = React.useMemo(() => {
    const months = {};
    repositories.forEach(repo => {
      const date = new Date(repo.updated_at);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      months[monthKey] = (months[monthKey] || 0) + 1;
    });
    
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-12) // Last 12 months
      .map(([month, count]) => ({
        month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        count
      }));
  }, [repositories]);

  // Top repositories by stars
  const topRepos = [...repositories]
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 10)
    .map(repo => ({
      name: repo.name.length > 20 ? repo.name.substring(0, 20) + '...' : repo.name,
      stars: repo.stargazers_count || 0
    }));

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'blue' }) => (
    <div className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 bg-${color}-100 dark:bg-${color}-900/20 rounded-full`}>
          <Icon className={`h-6 w-6 text-${color}-600 dark:text-${color}-400`} />
        </div>
      </div>
    </div>
  );

  const ChartCard = ({ title, children }) => (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Star}
          title="Total Repositories"
          value={stats.total.toLocaleString()}
          subtitle="In your collection"
          color="yellow"
        />
        <StatCard
          icon={GitBranch}
          title="Total Stars"
          value={stats.totalStars.toLocaleString()}
          subtitle="Across all repos"
          color="blue"
        />
        <StatCard
          icon={Activity}
          title="Total Forks"
          value={stats.totalForks.toLocaleString()}
          subtitle="Community activity"
          color="green"
        />
        <StatCard
          icon={Code}
          title="Languages"
          value={Object.keys(stats.languages || {}).length}
          subtitle="Different technologies"
          color="purple"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Languages Distribution */}
        <ChartCard title="Programming Languages">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={languageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {languageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Categories Distribution */}
        <ChartCard title="Repository Categories">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fill: '#9ca3af' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Quality Scores */}
        <ChartCard title="Quality Score Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={qualityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {qualityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Complexity Levels */}
        <ChartCard title="Complexity Levels">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={complexityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fill: '#9ca3af' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="value" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Activity Chart */}
      {activityData.length > 1 && (
        <ChartCard title="Repository Activity (Last 12 Months)">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="month" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <YAxis tick={{ fill: '#9ca3af' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="count" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Top Repositories */}
      <ChartCard title="Top Repositories by Stars">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topRepos} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis type="number" tick={{ fill: '#9ca3af' }} />
            <YAxis 
              type="category" 
              dataKey="name" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              width={100}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="stars" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

export default StatisticsDashboard;