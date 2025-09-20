import React, { useState } from 'react';
import { TrendingUp, Search, MessageSquare, Users, BarChart3, CheckCircle } from 'lucide-react';
import Chart from './Chart';

const DemandValidation = () => {
  const [selectedNiche, setSelectedNiche] = useState('');
  const [validationResults, setValidationResults] = useState(null);

  const niches = [
    'AI-Powered Fitness Coaching',
    'Sustainable Pet Products',
    'Digital Nomad Tools',
    'Smart Home Security',
  ];

  const handleValidateNiche = () => {
    if (!selectedNiche) return;

    // Mock validation results
    setValidationResults({
      overallScore: 78,
      signals: [
        {
          type: 'Search Trends',
          score: 85,
          status: 'strong',
          details: 'Search volume increased by 45% over the last 6 months',
          icon: TrendingUp,
        },
        {
          type: 'Social Sentiment',
          score: 72,
          status: 'moderate',
          details: 'Positive sentiment in 68% of social media mentions',
          icon: MessageSquare,
        },
        {
          type: 'Community Activity',
          score: 81,
          status: 'strong',
          details: 'Active discussions in 12+ relevant communities',
          icon: Users,
        },
        {
          type: 'Market Indicators',
          score: 74,
          status: 'moderate',
          details: 'Growing investment and startup activity in this space',
          icon: BarChart3,
        },
      ],
      trendData: [
        { name: 'Jan', value: 45 },
        { name: 'Feb', value: 52 },
        { name: 'Mar', value: 61 },
        { name: 'Apr', value: 58 },
        { name: 'May', value: 69 },
        { name: 'Jun', value: 78 },
      ],
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'strong': return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30';
      case 'moderate': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'weak': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-slate-400 bg-slate-500/20 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Demand Validation Signals</h1>
        <p className="text-slate-300">
          Analyze market demand indicators to validate your niche opportunities.
        </p>
      </div>

      {/* Niche Selection */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Select a niche to validate
            </label>
            <select
              value={selectedNiche}
              onChange={(e) => setSelectedNiche(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option value="">Choose a niche...</option>
              {niches.map((niche, index) => (
                <option key={index} value={niche}>{niche}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleValidateNiche}
              disabled={!selectedNiche}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Search className="h-5 w-5" />
              <span>Validate Demand</span>
            </button>
          </div>
        </div>
      </div>

      {/* Validation Results */}
      {validationResults && (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Validation Score</h2>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-emerald-400" />
                <span className="text-2xl font-bold text-white">{validationResults.overallScore}/100</span>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${validationResults.overallScore}%` }}
              ></div>
            </div>
            <p className="text-sm text-slate-400 mt-2">
              Strong validation signals indicate good market potential for this niche.
            </p>
          </div>

          {/* Signal Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {validationResults.signals.map((signal, index) => {
              const Icon = signal.icon;
              return (
                <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Icon className="h-6 w-6 text-cyan-400" />
                      <h3 className="font-semibold text-white">{signal.type}</h3>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(signal.status)}`}>
                      {signal.status}
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-400">Score</span>
                      <span className="font-medium text-white">{signal.score}/100</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                        style={{ width: `${signal.score}%` }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300">{signal.details}</p>
                </div>
              );
            })}
          </div>

          {/* Trend Chart */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Demand Trend Analysis</h3>
            <Chart type="line" data={validationResults.trendData} />
          </div>

          {/* Recommendations */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">AI Recommendations</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300">Strong search trends suggest growing interest. Consider targeting early adopters.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300">Social sentiment is positive but could improve. Focus on addressing common pain points.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300">Monitor competitor activity closely as market becomes more crowded.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!validationResults && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
            <TrendingUp className="h-8 w-8 text-cyan-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">Validate Market Demand</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            Select a niche to analyze demand signals and market validation indicators.
          </p>
        </div>
      )}
    </div>
  );
};

export default DemandValidation;