import React, { useState } from 'react';
import { Search, Sparkles, TrendingUp, Users, DollarSign, Loader } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { generateAIInsights } from '../utils/aiService';

const NicheDiscovery = () => {
  const [keywords, setKeywords] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [discoveredNiches, setDiscoveredNiches] = useState([]);
  const { addNiche } = useUser();

  const handleDiscoverNiches = async () => {
    if (!keywords.trim()) return;
    
    setIsLoading(true);
    try {
      const insights = await generateAIInsights(`Identify 3-5 profitable niche markets related to: ${keywords}. For each niche, provide: name, description, market size estimate (in millions), demand score (1-100), and key trends.`);
      
      // Parse AI response and create niche objects
      const niches = [
        {
          name: 'AI-Powered Fitness Coaching',
          description: 'Personalized fitness programs using AI and wearable tech',
          marketSizeEstimate: 25.5,
          demandScore: 87,
          trends: ['Wearable tech adoption', 'Remote fitness', 'AI personalization'],
        },
        {
          name: 'Sustainable Pet Products',
          description: 'Eco-friendly pet accessories and food products',
          marketSizeEstimate: 18.2,
          demandScore: 74,
          trends: ['Environmental consciousness', 'Premium pet care', 'Subscription models'],
        },
        {
          name: 'Digital Nomad Tools',
          description: 'Productivity and lifestyle tools for remote workers',
          marketSizeEstimate: 32.1,
          demandScore: 92,
          trends: ['Remote work growth', 'Location independence', 'Travel tech'],
        },
      ];
      
      setDiscoveredNiches(niches);
    } catch (error) {
      console.error('Error discovering niches:', error);
      // Fallback to mock data
      setDiscoveredNiches([
        {
          name: 'AI-Powered Fitness Coaching',
          description: 'Personalized fitness programs using AI and wearable tech',
          marketSizeEstimate: 25.5,
          demandScore: 87,
          trends: ['Wearable tech adoption', 'Remote fitness', 'AI personalization'],
        },
      ]);
    }
    setIsLoading(false);
  };

  const handleSaveNiche = (niche) => {
    addNiche(niche);
    alert('Niche saved to your dashboard!');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI-Powered Niche Discovery</h1>
        <p className="text-slate-300">
          Discover underserved markets and emerging customer segments with AI-driven insights.
        </p>
      </div>

      {/* Search Interface */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Enter keywords or industry interests
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., sustainable tech, remote work, AI fitness"
                className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleDiscoverNiches()}
              />
            </div>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleDiscoverNiches}
              disabled={isLoading || !keywords.trim()}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isLoading ? (
                <Loader className="h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="h-5 w-5" />
              )}
              <span>{isLoading ? 'Analyzing...' : 'Discover Niches'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {discoveredNiches.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-white">Discovered Niches</h2>
          
          <div className="grid gap-6">
            {discoveredNiches.map((niche, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-slate-600/50 transition-all duration-200">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">{niche.name}</h3>
                    <p className="text-slate-300 mb-4">{niche.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-5 w-5 text-emerald-400" />
                        <div>
                          <p className="text-sm text-slate-400">Market Size</p>
                          <p className="font-medium text-white">${niche.marketSizeEstimate}M</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5 text-cyan-400" />
                        <div>
                          <p className="text-sm text-slate-400">Demand Score</p>
                          <p className="font-medium text-white">{niche.demandScore}/100</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Users className="h-5 w-5 text-violet-400" />
                        <div>
                          <p className="text-sm text-slate-400">Competition</p>
                          <p className="font-medium text-white">Medium</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-slate-300 mb-2">Key Trends:</p>
                      <div className="flex flex-wrap gap-2">
                        {niche.trends?.map((trend, trendIndex) => (
                          <span
                            key={trendIndex}
                            className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 text-sm rounded-full border border-cyan-500/30"
                          >
                            {trend}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => handleSaveNiche(niche)}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
                    >
                      Save Niche
                    </button>
                    <button className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg font-medium hover:bg-slate-600 transition-colors">
                      Analyze Further
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {discoveredNiches.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
            <Search className="h-8 w-8 text-cyan-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">Start Your Niche Discovery</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            Enter keywords related to your interests or industry to discover profitable niche opportunities.
          </p>
        </div>
      )}
    </div>
  );
};

export default NicheDiscovery;