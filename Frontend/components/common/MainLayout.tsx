
import React from 'react';
import Header from './Header';
import { useLocation } from 'react-router-dom';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-background dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header />
      <main>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div key={location.pathname} className="fade-in-up">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;