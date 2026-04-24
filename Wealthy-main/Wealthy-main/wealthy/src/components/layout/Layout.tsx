import React from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
  currentView: 'home' | 'dashboard' | 'transactions' | 'insights';
  setCurrentView: (view: 'home' | 'dashboard' | 'transactions' | 'insights') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setCurrentView }) => {
  return (
    <div className="flex flex-col h-screen w-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50 overflow-hidden relative">
      {/* Floating Island Header */}
      <div className="absolute top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 md:px-8 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-[1600px]">
          <Header currentView={currentView} setCurrentView={setCurrentView} />
        </div>
      </div>
      
      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto pt-24 pb-12">
        <div className={`mx-auto w-full max-w-[1600px] ${currentView === 'home' ? '' : 'px-4 md:px-6 lg:px-8'}`}>
          {children}
        </div>
      </main>
    </div>
  );
};
