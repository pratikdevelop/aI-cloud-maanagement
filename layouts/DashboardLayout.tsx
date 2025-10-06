import React, { useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DashboardPage from '../pages/DashboardPage';
import ResourcesPage from '../pages/ResourcesPage';
import OptimizationPage from '../pages/OptimizationPage';
import BillingPage from '../pages/BillingPage';
import SecurityPage from '../pages/SecurityPage';
import SettingsPage from '../pages/SettingsPage';
import { useData } from '../context/DataContext';

const DashboardLayout: React.FC = () => {
  const { activeView, setSearchTerm } = useData();
  
  useEffect(() => {
    // Clear search when changing views for a better UX, but not if we are on the resources page
    if (activeView !== 'resources') {
      setSearchTerm('');
    }
  }, [activeView, setSearchTerm]);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardPage />;
      case 'resources':
        return <ResourcesPage />;
      case 'optimization':
        return <OptimizationPage />;
      case 'billing':
        return <BillingPage />;
      case 'security':
        return <SecurityPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        // This case should ideally not be hit if auth is true,
        // but it's a safe fallback.
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-800/50 p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
