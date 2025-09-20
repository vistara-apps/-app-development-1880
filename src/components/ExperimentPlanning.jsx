import React, { useState } from 'react';
import { Lightbulb, Target, Calendar, TrendingUp, Plus, Play, Pause } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const ExperimentPlanning = () => {
  const [selectedIdea, setSelectedIdea] = useState('');
  const [experiments, setExperiments] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { addExperiment } = useUser();

  const productIdeas = [
    'AI Fitness Coach App',
    'Sustainable Pet Food Subscription',
    'Digital Nomad Workspace Finder',
    'Smart Home Security Dashboard',
  ];

  const experimentTemplates = [
    {
      type: 'Landing Page Test',
      description: 'Create a landing page to measure conversion interest',
      duration: '1-2 weeks',
      metrics: ['Click-through rate', 'Email signups', 'Bounce rate'],
      difficulty: 'Easy',
    },
    {
      type: 'Social Media Campaign',
      description: 'Run targeted ads to gauge audience engagement',
      duration: '2-3 weeks',
      metrics: ['Engagement rate', 'Lead generation', 'Cost per acquisition'],
      difficulty: 'Medium',
    },
    {
      type: 'MVP Beta Test',
      description: 'Build minimal viable product for user feedback',
      duration: '4-6 weeks',
      metrics: ['User retention', 'Feature usage', 'User feedback scores'],
      difficulty: 'Hard',
    },
    {
      type: 'Community Validation',
      description: 'Engage with target communities for feedback',
      duration: '1-3 weeks',
      metrics: ['Community engagement', 'Feedback quality', 'Interest level'],
      difficulty: 'Easy',
    },
  ];

  const [newExperiment, setNewExperiment] = useState({
    type: '',
    hypothesis: '',
    metrics: [],
    duration: '',
  });

  const handleCreateExperiment = () => {
    if (!selectedIdea || !newExperiment.type || !newExperiment.hypothesis) return;

    const experiment = {
      ideaId: selectedIdea,
      type: newExperiment.type,
      hypothesis: newExperiment.hypothesis,
      metrics: newExperiment.metrics,
      duration: newExperiment.duration,
      status: 'planned',
    };

    setExperiments(prev => [...prev, { ...experiment, experimentId: Date.now().toString() }]);
    addExperiment(experiment);
    setShowCreateForm(false);
    setNewExperiment({ type: '', hypothesis: '', metrics: [], duration: '' });
  };

  const toggleExperimentStatus = (id) => {
    setExperiments(prev => prev.map(exp => 
      exp.experimentId === id 
        ? { ...exp, status: exp.status === 'running' ? 'paused' : 'running' }
        : exp
    ));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI-Assisted Experiment Planning</h1>
        <p className="text-slate-300">
          Design and execute data-driven growth experiments to validate your product ideas.
        </p>
      </div>

      {/* Product Idea Selection */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Select product idea to experiment with
            </label>
            <select
              value={selectedIdea}
              onChange={(e) => setSelectedIdea(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Choose a product idea...</option>
              {productIdeas.map((idea, index) => (
                <option key={index} value={idea}>{idea}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            disabled={!selectedIdea}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Create Experiment</span>
          </button>
        </div>
      </div>

      {/* Experiment Templates */}
      {selectedIdea && !showCreateForm && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-white">Recommended Experiment Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experimentTemplates.map((template, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-slate-600/50 transition-all duration-200">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-white">{template.type}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    template.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                    template.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                    'bg-red-500/20 text-red-400 border border-red-500/30'
                  }`}>
                    {template.difficulty}
                  </span>
                </div>
                
                <p className="text-slate-300 mb-4">{template.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-400">Duration: {template.duration}</span>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-slate-300 mb-2">Key Metrics:</p>
                    <div className="flex flex-wrap gap-2">
                      {template.metrics.map((metric, metricIndex) => (
                        <span
                          key={metricIndex}
                          className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-md"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    setNewExperiment({
                      type: template.type,
                      hypothesis: '',
                      metrics: template.metrics,
                      duration: template.duration,
                    });
                    setShowCreateForm(true);
                  }}
                  className="w-full px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
                >
                  Use This Template
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Experiment Form */}
      {showCreateForm && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Create New Experiment</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Experiment Type</label>
              <input
                type="text"
                value={newExperiment.type}
                onChange={(e) => setNewExperiment(prev => ({ ...prev, type: e.target.value }))}
                placeholder="e.g., Landing Page Test"
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Hypothesis</label>
              <textarea
                value={newExperiment.hypothesis}
                onChange={(e) => setNewExperiment(prev => ({ ...prev, hypothesis: e.target.value }))}
                placeholder="I believe that [action] will result in [outcome] because [reasoning]"
                rows={3}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Duration</label>
              <input
                type="text"
                value={newExperiment.duration}
                onChange={(e) => setNewExperiment(prev => ({ ...prev, duration: e.target.value }))}
                placeholder="e.g., 2 weeks"
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-4 mt-6">
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-6 py-3 bg-slate-700 text-slate-300 rounded-lg font-medium hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateExperiment}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              Create Experiment
            </button>
          </div>
        </div>
      )}

      {/* Active Experiments */}
      {experiments.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-white">Your Experiments</h2>
          
          <div className="space-y-4">
            {experiments.map((experiment, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-white mb-1">{experiment.type}</h3>
                    <p className="text-sm text-slate-400">Product: {experiment.ideaId}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      experiment.status === 'running' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                      experiment.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                    }`}>
                      {experiment.status}
                    </span>
                    
                    <button
                      onClick={() => toggleExperimentStatus(experiment.experimentId)}
                      className="p-2 text-slate-400 hover:text-white transition-colors"
                    >
                      {experiment.status === 'running' ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                
                <p className="text-slate-300 mb-4">{experiment.hypothesis}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span className="text-slate-400">{experiment.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-slate-400" />
                      <span className="text-slate-400">{experiment.metrics?.length || 0} metrics</span>
                    </div>
                  </div>
                  
                  <button className="text-cyan-400 hover:text-cyan-300 font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!selectedIdea && experiments.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
            <Lightbulb className="h-8 w-8 text-cyan-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">Plan Your First Experiment</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            Select a product idea to get AI-powered experiment suggestions and start validating your concepts.
          </p>
        </div>
      )}
    </div>
  );
};

export default ExperimentPlanning;