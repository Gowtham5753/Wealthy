import React from 'react';
import { Moon, Sun, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { useFinance } from '../../context/FinanceContext';
import { Role } from '../../types';
import { cn } from '../../utils/cn';

interface HeaderProps {
  currentView: 'home' | 'dashboard' | 'transactions' | 'insights';
  setCurrentView: (view: 'home' | 'dashboard' | 'transactions' | 'insights') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const { role, setRole, isDarkMode, toggleDarkMode } = useFinance();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'insights', label: 'Insights' },
  ] as const;

  return (
    <header className="flex h-16 w-full items-center justify-between rounded-full border border-gray-200/50 bg-white/70 backdrop-blur-xl px-4 dark:border-gray-800/50 dark:bg-gray-950/70 md:px-6 transition-all duration-300 shadow-lg shadow-gray-200/20 dark:shadow-black/20">
      <div 
        className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight cursor-pointer group" 
        onClick={() => setCurrentView('home')}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-900 shadow-md border border-gray-200/80 group-hover:shadow-lg transition-all duration-300 overflow-hidden">
          <img 
            src="/logo.png" 
            alt="Wealthy Logo" 
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=100'; }}
          />
        </div>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300">
          Wealthy
        </span>
      </div>
      
      <nav className="hidden md:flex items-center gap-1.5 bg-gray-100/50 dark:bg-gray-900/50 p-1.5 rounded-full border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md shadow-sm">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={cn(
              "px-5 py-1.5 rounded-full text-sm font-semibold transition-all duration-300",
              currentView === item.id
                ? "bg-white dark:bg-gray-800 text-emerald-600 dark:text-emerald-400 shadow-sm ring-1 ring-gray-200/50 dark:ring-gray-700/50"
                : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-gray-800/50"
            )}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden sm:flex items-center gap-2.5 bg-gray-50 dark:bg-gray-900/50 px-3 py-1.5 rounded-full border border-gray-200/50 dark:border-gray-800/50">
          <User className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <Select 
            value={role} 
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-[100px] h-7 bg-transparent border-none text-sm font-medium focus:ring-0 p-0 cursor-pointer"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </Select>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleDarkMode} 
          className="rounded-full h-10 w-10 bg-gray-50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
        >
          {isDarkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
        </Button>

        {/* Mobile menu dropdown */}
        <div className="sm:hidden">
          <Select 
            value={currentView} 
            onChange={(e) => setCurrentView(e.target.value as any)}
            className="w-[110px] h-9 text-sm font-medium"
          >
            {navItems.map(item => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </Select>
        </div>
      </div>
    </header>
  );
};
