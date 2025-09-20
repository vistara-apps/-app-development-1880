import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'founder@startup.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString(),
  });

  const [niches, setNiches] = useState([]);
  const [productIdeas, setProductIdeas] = useState([]);
  const [experiments, setExperiments] = useState([]);
  const [forecasts, setForecasts] = useState([]);

  const addNiche = (niche) => {
    const newNiche = {
      ...niche,
      nicheId: Date.now().toString(),
      creationDate: new Date().toISOString(),
    };
    setNiches(prev => [...prev, newNiche]);
    return newNiche;
  };

  const addProductIdea = (idea) => {
    const newIdea = {
      ...idea,
      ideaId: Date.now().toString(),
    };
    setProductIdeas(prev => [...prev, newIdea]);
    return newIdea;
  };

  const addExperiment = (experiment) => {
    const newExperiment = {
      ...experiment,
      experimentId: Date.now().toString(),
      startDate: new Date().toISOString(),
    };
    setExperiments(prev => [...prev, newExperiment]);
    return newExperiment;
  };

  const addForecast = (forecast) => {
    const newForecast = {
      ...forecast,
      forecastId: Date.now().toString(),
      projectionDate: new Date().toISOString(),
    };
    setForecasts(prev => [...prev, newForecast]);
    return newForecast;
  };

  return (
    <UserContext.Provider value={{
      user,
      niches,
      productIdeas,
      experiments,
      forecasts,
      addNiche,
      addProductIdea,
      addExperiment,
      addForecast,
    }}>
      {children}
    </UserContext.Provider>
  );
};