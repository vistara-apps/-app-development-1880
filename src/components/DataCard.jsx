import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const DataCard = ({ title, value, change, trend, icon: Icon, color = 'cyan' }) => {
  const colorClasses = {
    cyan: 'from-cyan-500 to-blue-500',
    emerald: 'from-emerald-500 to-teal-500',
    blue: 'from-blue-500 to-indigo-500',
    violet: 'from-violet-500 to-purple-500',
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-slate-600/50 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-gradient-to-r ${colorClasses[color]} bg-opacity-20`}>
          <Icon className={`h-6 w-6 text-${color}-400`} />
        </div>
        <div className="flex items-center space-x-1 text-sm">
          {trend === 'up' ? (
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-400" />
          )}
          <span className={`font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
            {change}
          </span>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-1">{value}</h3>
        <p className="text-sm text-slate-400">{title}</p>
      </div>
    </div>
  );
};

export default DataCard;