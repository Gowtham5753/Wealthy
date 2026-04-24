import React, { useMemo } from 'react';
import { DollarSign, Wallet, CreditCard, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import { format, subMonths } from 'date-fns';

export const SummaryCards: React.FC = () => {
  const { transactions } = useFinance();

  const stats = useMemo(() => {
    const currentMonth = format(new Date(), 'yyyy-MM');
    const lastMonth = format(subMonths(new Date(), 1), 'yyyy-MM');

    let totalIncome = 0;
    let totalExpenses = 0;
    let currentMonthIncome = 0;
    let currentMonthExpenses = 0;
    let lastMonthIncome = 0;
    let lastMonthExpenses = 0;

    transactions.forEach(t => {
      const isCurrentMonth = t.date.startsWith(currentMonth);
      const isLastMonth = t.date.startsWith(lastMonth);

      if (t.type === 'income') {
        totalIncome += t.amount;
        if (isCurrentMonth) currentMonthIncome += t.amount;
        if (isLastMonth) lastMonthIncome += t.amount;
      } else {
        totalExpenses += t.amount;
        if (isCurrentMonth) currentMonthExpenses += t.amount;
        if (isLastMonth) lastMonthExpenses += t.amount;
      }
    });

    const totalBalance = totalIncome - totalExpenses;
    const currentMonthBalance = currentMonthIncome - currentMonthExpenses;
    const lastMonthBalance = lastMonthIncome - lastMonthExpenses;

    const calcChange = (current: number, last: number) => {
      if (last === 0) return current > 0 ? 100 : 0;
      return ((current - last) / last) * 100;
    };

    return {
      balance: totalBalance,
      income: totalIncome,
      expenses: totalExpenses,
      balanceChange: calcChange(currentMonthBalance, lastMonthBalance),
      incomeChange: calcChange(currentMonthIncome, lastMonthIncome),
      expensesChange: calcChange(currentMonthExpenses, lastMonthExpenses),
    };
  }, [transactions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const ChangeIndicator = ({ value, invertColors = false }: { value: number, invertColors?: boolean }) => {
    const isPositive = value >= 0;
    const isGood = invertColors ? !isPositive : isPositive;
    const colorClass = isGood ? 'text-emerald-500' : 'text-red-500';
    const Icon = isPositive ? TrendingUp : TrendingDown;
    
    return (
      <div className={`flex items-center text-xs font-medium ${colorClass}`}>
        <Icon className="mr-1 h-3 w-3" />
        {Math.abs(value).toFixed(1)}%
        <span className="text-gray-500 dark:text-gray-400 ml-1 font-normal">from last month</span>
      </div>
    );
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          <Wallet className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(stats.balance)}</div>
          <div className="mt-1">
            <ChangeIndicator value={stats.balanceChange} />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <DollarSign className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(stats.income)}</div>
          <div className="mt-1">
            <ChangeIndicator value={stats.incomeChange} />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <CreditCard className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(stats.expenses)}</div>
          <div className="mt-1">
            <ChangeIndicator value={stats.expensesChange} invertColors={true} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
