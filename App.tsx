
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import UserManagementPage from './components/UserManagementPage';
import Header from './components/Header';
import { Role } from './types';

export enum AppView {
  DASHBOARD = 'dashboard',
  USER_MANAGEMENT = 'user_management',
}

const App: React.FC = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  if (!user) {
    return <LoginPage />;
  }

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <DashboardPage />;
      case AppView.USER_MANAGEMENT:
        // This is a simple route guard
        if (user.role === Role.ADMIN) {
          return <UserManagementPage />;
        }
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-gray-800 rounded-lg">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            <h1 className="text-3xl font-bold text-red-400">Access Denied</h1>
            <p className="text-gray-400 mt-2">You do not have permission to view this page.</p>
          </div>
        );
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
