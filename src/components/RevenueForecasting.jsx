import React, { useState } from 'react';
import { DollarSign, TrendingUp, Users, Calculator, BarChart3 } from 'lucide-react';
import Chart from './Chart';
import { useUser } from '../contexts/UserContext';

const RevenueForecasting = () => {
  const [selectedIdea, setSelectedIdea] = useState('');
  const [businessModel, setBusinessModel] = useState('');
  const [forecast, setForecast] = useState(null);
  const { addForecast } = useUser();

  const productIdeas = [
    'AI Fitness Coach App',
    'Sustainable Pet Food Subscription',
    'Digital Nomad Workspace Finder',
    'Smart Home Security Dashboard',
  ];

  const businessModels = [
    { id: 'subscription', name: 'Subscription (SaaS)', desc: 'Monthly recurring revenue' },
    { id: 'marketplace', name: 'Marketplace', desc: 'Commission-based revenue' },
    { id: 'freemium', name: 'Freemium', desc: 'Free tier with premium upgrades' },
    { id: 'one-time', name: 'One-time Purchase', desc: 'Single payment model' },
  ];

  const [inputs, setInputs] = useState({
    pricing: '',
    conversionRate: '',
    monthlyTraffic: '',
    churnRate: '',
    growthRate: '',
  });

  const handleGenerateForecast = () => {
    if (!selectedIdea || !businessModel) return;

    // Mock forecast calculation
    const monthlyRevenue = parseFloat(inputs.pricing) * parseFloat(inputs.monthlyTraffic) * (parseFloat(inputs.conversionRate) / 100);
    const projections = [];
    
    for (let i = 1; i <= 12; i++) {
      const growth = Math.pow(1 + (parseFloat(inputs.growthRate) / 100), i);
      const churn = businessModel === 'subscription' ? (1 - parseFloat(inputs.churnRate) / 100) : 1;
      const revenue = monthlyRevenue * growth * churn;
      
      projections.push({
        name: `Month ${i}`,
        revenue: Math.round(revenue),
        users: Math.round(parseFloat(inputs.monthlyTraffic) * growth * (parseFloat(inputs.conversionRate) / 100)),
      });
    }

    const totalRevenue = projections.reduce((sum, month) => sum + month.revenue, 0);
    const avgMonthlyRevenue = totalRevenue / 12;

    setForecast({
      selectedIdea,
      businessModel,
      projections,
      summary: {
        totalRevenue,
        avgMonthlyRevenue,
        totalUsers: projections[11].users,
        breakEvenMonth: projections.findIndex(p => p.revenue > 5000) + 1 || 'N/A',
      },
    });

    addForecast({
      ideaId: selectedIdea,
      revenueEstimate: totalRevenue,
      userGrowthEstimate: projections[11].users,
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Predictive Revenue Analytics</h1>
        <p className="text-slate-300">
          Generate AI-powered revenue forecasts and growth projections for your product ideas.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Forecast Parameters</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Product Idea</label>
            <select
              value={selectedIdea}
              onChange={(e) => setSelectedIdea(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Select product idea...</option>
              {productIdeas.map((idea, index) => (
                <option key={index} value={idea}>{idea}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Business Model</label>
            <select
              value={businessModel}
              onChange={(e) => setBusinessModel(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Select business model...</option>
              {businessModels.map((model) => (
                <option key={model.id} value={model.id}>{model.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Pricing ($)</label>
            <input
              type="number"
              value={inputs.pricing}
              onChange={(e) => setInputs(prev => ({ ...prev, pricing: e.target.value }))}
              placeholder="e.g., 29"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Traffic/Leads</label>
            <input
              type="number"
              value={inputs.monthlyTraffic}
              onChange={(e) => setInputs(prev => ({ ...prev, monthlyTraffic: e.target.value }))}
              placeholder="e.g., 1000"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Conversion Rate (%)</label>
            <input
              type="number"
              value={inputs.conversionRate}
              onChange={(e) => setInputs(prev => ({ ...prev, conversionRate: e.target.value }))}
              placeholder="e.g., 2.5"
              step="0.1"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Growth Rate (%)</label>
            <input
              type="number"
              value={inputs.growthRate}
              onChange={(e) => setInputs(prev => ({ ...prev, growthRate: e.target.value }))}
              placeholder="e.g., 15"
              step="0.1"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {businessModel === 'subscription' && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Churn Rate (%)</label>
              <input
                type="number"
                value={inputs.churnRate}
                onChange={(e) => setInputs(prev => ({ ...prev, churnRate: e.target.value }))}
                placeholder="e.g., 5"
                step="0.1"
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          )}
        </div>

        <div className="mt-6">
          <button
            onClick={handleGenerateForecast}
            disabled={!selectedIdea || !businessModel || !inputs.pricing || !inputs.conversionRate || !inputs.monthlyTraffic}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Calculator className="h-5 w-5" />
            <span>Generate Forecast</span>
          </button>
        </div>
      </div>

      {/* Forecast Results */}
      {forecast && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
              <div className="flex items-center space-x-3 mb-2">
                <DollarSign className="h-6 w-6 text-emerald-400" />
                <h3 className="font-medium text-slate-300">12-Month Revenue</h3>
              </div>
              <p className="text-2xl font-bold text-white">${forecast.summary.totalRevenue.toLocaleString()}</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
              <div className="flex items-center space-x-3 mb-2">
                <TrendingUp className="h-6 w-6 text-cyan-400" />
                <h3 className="font-medium text-slate-300">Avg Monthly Revenue</h3>
              </div>
              <p className="text-2xl font-bold text-white">${Math.round(forecast.summary.avgMonthlyRevenue).toLocaleString()}</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
              <div className="flex items-center space-x-3 mb-2">
                <Users className="h-6 w-6 text-violet-400" />
                <h3 className="font-medium text-slate-300">Total Users</h3>
              </div>
              <p className="text-2xl font-bold text-white">{forecast.summary.totalUsers.toLocaleString()}</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
              <div className="flex items-center space-x-3 mb-2">
                <BarChart3 className="h-6 w-6 text-blue-400" />
                <h3 className="font-medium text-slate-300">Break-even Month</h3>
              </div>
              <p className="text-2xl font-bold text-white">{forecast.summary.breakEvenMonth}</p>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Revenue Projection</h3>
            <Chart type="line" data={forecast.projections.map(p => ({ name: p.name, value: p.revenue }))} />
          </div>

          {/* Detailed Projections */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-600">
                    <th className="text-left py-3 text-slate-300">Month</th>
                    <th className="text-right py-3 text-slate-300">Revenue</th>
                    <th className="text-right py-3 text-slate-300">Users</th>
                    <th className="text-right py-3 text-slate-300">Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {forecast.projections.map((month, index) => (
                    <tr key={index} className="border-b border-slate-700/50">
                      <td className="py-3 text-white">{month.name}</td>
                      <td className="py-3 text-right text-white">${month.revenue.toLocaleString()}</td>
                      <td className="py-3 text-right text-slate-300">{month.users.toLocaleString()}</td>
                      <td className="py-3 text-right">
                        {index > 0 ? (
                          <span className="text-emerald-400">
                            +{(((month.revenue - forecast.projections[index - 1].revenue) / forecast.projections[index - 1].revenue) * 100).toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">AI-Powered Insights</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300">Your projected growth rate is above industry average. Focus on customer retention to maintain momentum.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300">Consider implementing referral programs around month 6 to accelerate user acquisition.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300">Monitor churn rates closely as you scale. Small improvements can significantly impact long-term revenue.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!forecast && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
            <DollarSign className="h-8 w-8 text-cyan-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">Generate Revenue Forecast</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            Enter your product parameters to get AI-powered revenue projections and growth insights.
          </p>
        </div>
      )}
    </div>
  );
};

export default RevenueForecasting;