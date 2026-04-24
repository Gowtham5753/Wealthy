/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import { Layout } from './components/layout/Layout';
import { Home } from './components/home/Home';
import { Dashboard } from './components/dashboard/Dashboard';
import { Transactions } from './components/transactions/Transactions';
import { Insights } from './components/dashboard/Insights';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'transactions' | 'insights'>('home');

  return (
    <FinanceProvider>
      <Layout currentView={currentView} setCurrentView={setCurrentView}>
        <div className="pb-12">
          {currentView === 'home' && <Home onNavigate={setCurrentView} />}
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'transactions' && <Transactions />}
          {currentView === 'insights' && <Insights />}
        </div>
      </Layout>
    </FinanceProvider>
  );
}
