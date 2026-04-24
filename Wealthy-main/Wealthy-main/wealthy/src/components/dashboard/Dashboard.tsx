import React from 'react';
import { SummaryCards } from './SummaryCards';
import { BalanceChart } from './BalanceChart';
import { SpendingChart } from './SpendingChart';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <SummaryCards />
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="md:col-span-2 lg:col-span-4">
          <BalanceChart />
        </div>
        <div className="md:col-span-2 lg:col-span-3">
          <SpendingChart />
        </div>
      </div>
    </div>
  );
};
