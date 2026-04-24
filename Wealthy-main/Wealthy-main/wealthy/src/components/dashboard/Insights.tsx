import React, { useMemo } from 'react';
import { Lightbulb, TrendingDown, TrendingUp, AlertCircle, PieChart as PieChartIcon, Activity, Target, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import { format, subMonths, differenceInDays, startOfMonth, endOfMonth } from 'date-fns';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

export const Insights: React.FC = () => {
  const { transactions, isDarkMode } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    const incomes = transactions.filter(t => t.type === 'income');
    
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);

    // 1. Highest spending category
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    let highestCategory = 'None';
    let highestAmount = 0;
    Object.entries(categoryTotals).forEach(([cat, amount]) => {
      if (amount > highestAmount) {
        highestAmount = amount;
        highestCategory = cat;
      }
    });

    // Pie chart data
    const pieData = Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5); // Top 5 categories

    // 2. Monthly comparison
    const currentMonth = format(new Date(), 'yyyy-MM');
    const lastMonth = format(subMonths(new Date(), 1), 'yyyy-MM');

    const currentMonthExpenses = expenses
      .filter(t => t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + t.amount, 0);
      
    const lastMonthExpenses = expenses
      .filter(t => t.date.startsWith(lastMonth))
      .reduce((sum, t) => sum + t.amount, 0);

    const expenseDiff = currentMonthExpenses - lastMonthExpenses;
    const expenseDiffPercent = lastMonthExpenses === 0 ? 100 : (expenseDiff / lastMonthExpenses) * 100;

    // 3. Largest single expense
    const largestExpense = expenses.length > 0 
      ? expenses.reduce((max, t) => t.amount > max.amount ? t : max, expenses[0])
      : null;

    // 4. Savings Rate
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    // 5. Average Daily Spending (current month)
    const today = new Date();
    const daysInCurrentMonth = differenceInDays(today, startOfMonth(today)) + 1;
    const avgDailySpending = currentMonthExpenses / daysInCurrentMonth;

    // Bar chart data (Income vs Expense)
    const barData = [
      { name: 'Income', amount: totalIncome, fill: '#10b981' },
      { name: 'Expenses', amount: totalExpenses, fill: '#ef4444' }
    ];

    return {
      highestCategory,
      highestAmount,
      expenseDiffPercent,
      expenseDiff,
      largestExpense,
      savingsRate,
      avgDailySpending,
      pieData,
      barData,
      totalIncome,
      totalExpenses
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Insights & Observations</h2>
        <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
          <p className="text-sm text-gray-500">Not enough data to generate insights yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Insights & Observations</h2>
      
      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Spending Category</CardTitle>
            <Lightbulb className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.highestCategory}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              ₹{insights.highestAmount.toFixed(2)} total spent
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Comparison</CardTitle>
            {insights.expenseDiff > 0 ? (
              <TrendingUp className="h-4 w-4 text-red-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-emerald-500" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.abs(insights.expenseDiffPercent).toFixed(1)}% {insights.expenseDiff > 0 ? 'Higher' : 'Lower'}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              than last month's expenses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Savings Rate</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.savingsRate.toFixed(1)}%</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              of total income saved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Daily Spending</CardTitle>
            <Activity className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{insights.avgDailySpending.toFixed(2)}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pictorial Summary Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Top Expenses Pie Chart */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5 text-indigo-500" />
              Top Expenses Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              {insights.pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={insights.pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {insights.pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Amount']}
                      contentStyle={{ 
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        borderColor: isDarkMode ? '#374151' : '#e5e7eb',
                        color: isDarkMode ? '#f9fafb' : '#111827',
                        borderRadius: '8px', 
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                      }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-gray-500">
                  No expense data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Income vs Expense Bar Chart */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-emerald-500" />
              Income vs Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              {(insights.totalIncome > 0 || insights.totalExpenses > 0) ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={insights.barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                    />
                    <YAxis 
                      tickFormatter={(value) => `₹${value}`} 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Amount']}
                      cursor={{ fill: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                      contentStyle={{ 
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        borderColor: isDarkMode ? '#374151' : '#e5e7eb',
                        color: isDarkMode ? '#f9fafb' : '#111827',
                        borderRadius: '8px', 
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                      }}
                    />
                    <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                      {insights.barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-gray-500">
                  No financial data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Insights */}
      {insights.largestExpense && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Largest Single Expense</CardTitle>
            <AlertCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{insights.largestExpense.amount.toFixed(2)}</div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Spent on <span className="font-semibold text-gray-900 dark:text-gray-200">{insights.largestExpense.description}</span> ({insights.largestExpense.category}) on {format(new Date(insights.largestExpense.date), 'MMM dd, yyyy')}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
