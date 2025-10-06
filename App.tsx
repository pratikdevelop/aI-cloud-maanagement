import React from 'react';
import { DataProvider, useData } from './context/DataContext';
import DashboardLayout from './layouts/DashboardLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import PricingPage from './pages/PricingPage';

const AppContent: React.FC = () => {
  const { isAuthenticated, activeView } = useData();

  if (isAuthenticated) {
    // Authenticated users see the main application
    return <DashboardLayout />;
  }

  // Unauthenticated users see the public-facing pages
  switch (activeView) {
    case 'login':
      return <LoginPage />;
    case 'signup':
      return <SignUpPage />;
    case 'pricing':
      return <PricingPage />;
    case 'landing':
    default:
      return <LandingPage />;
  }
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
};

export default App;
