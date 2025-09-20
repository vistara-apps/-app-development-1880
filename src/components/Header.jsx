import React from 'react';
import { Menu, Plane, User } from 'lucide-react';

const Header = ({ onMenuToggle }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Plane className="h-8 w-8 text-cyan-400 transform -rotate-12" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
                  NicheNavigator
                </h1>
                <p className="text-xs text-cyan-400 font-medium">AI-Driven Growth</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <div className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full text-xs font-medium text-white">
                Pro Plan
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-slate-300">
              <User className="h-6 w-6" />
              <span className="hidden sm:inline text-sm">founder@startup.com</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;