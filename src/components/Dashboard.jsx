import React from 'react';
import { TrendingUp, Target, Lightbulb, DollarSign, ArrowRight } from 'lucide-react';
import DataCard from './DataCard';
import Chart from './Chart';

const Dashboard = () => {
  const stats = [
    {
      title: 'Active Niches',
      value: '12',
      change: '+23%',
      trend: 'up',
      icon: Target,
      color: 'cyan',
    },
    {
      title: 'Validated Ideas',
      value: '8',
      change: '+15%',
      trend: 'up',
      icon: Lightbulb,
      color: 'emerald',
    },
    {
      title: 'Running Experiments',
      value: '5',
      change: '+67%',
      trend: 'up',
      icon: TrendingUp,
      color: 'blue',
    },
    {
      title: 'Revenue Forecast',
      value: '$24.5K',
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'violet',
    },
  ];

  const recentActivity = [
    { type: 'niche', title: 'AI-powered fitness apps niche discovered', time: '2 hours ago' },
    { type: 'validation', title: 'Demand signals for productivity tools validated', time: '4 hours ago' },
    { type: 'experiment', title: 'Landing page A/B test started', time: '1 day ago' },
    { type: 'forecast', title: 'Revenue projection updated for Q4', time: '2 days ago' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome to NicheNavigator
        </h1>
        <p className="text-slate-300">
          Discover, validate, and scale your next winning product idea with AI-driven insights.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <DataCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Growth Trends</h3>
          <Chart type="line" />
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">{activity.title}</p>
                  <p className="text-xs text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Discover New Niches', desc: 'Find untapped markets', action: 'Start Discovery' },
          { title: 'Validate Demand', desc: 'Check market signals', action: 'Run Analysis' },
          { title: 'Plan Experiments', desc: 'Design growth tests', action: 'Create Plan' },
          { title: 'Forecast Revenue', desc: 'Project future earnings', action: 'Generate Forecast' },
        ].map((action, index) => (
          <div key={index} className="bg-gradient-to-br from-slate-800/60 to-slate-700/40 backdrop-blur-sm rounded-lg border border-slate-600/50 p-4 hover:border-cyan-500/50 transition-all duration-200 group cursor-pointer">
            <h4 className="font-medium text-white mb-1">{action.title}</h4>
            <p className="text-sm text-slate-400 mb-3">{action.desc}</p>
            <div className="flex items-center text-cyan-400 text-sm font-medium group-hover:text-cyan-300">
              {action.action}
              <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;