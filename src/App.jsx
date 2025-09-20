import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NicheDiscovery from './components/NicheDiscovery';
import DemandValidation from './components/DemandValidation';
import ExperimentPlanning from './components/ExperimentPlanning';
import RevenueForecasting from './components/RevenueForecasting';
import { UserProvider } from './contexts/UserContext';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'niche-discovery':
        return <NicheDiscovery />;
      case 'demand-validation':
        return <DemandValidation />;
      case 'experiment-planning':
        return <ExperimentPlanning />;
      case 'revenue-forecasting':
        return <RevenueForecasting />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <UserProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar 
            isOpen={sidebarOpen}
            currentView={currentView}
            onViewChange={setCurrentView}
            onClose={() => setSidebarOpen(false)}
          />
          
          <main className="flex-1 lg:ml-64 transition-all duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
              {renderCurrentView()}
            </div>
          </main>
        </div>
      </div>
    </UserProvider>
  );
}

export default App;