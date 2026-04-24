import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, subDays } from 'date-fns';

export const BalanceChart: React.FC = () => {
  const { transactions, isDarkMode } = useFinance();

  const data = useMemo(() => {
    // Generate last 14 days
    const days = Array.from({ length: 14 }).map((_, i) => {
      const d = subDays(new Date(), 13 - i);
      return format(d, 'yyyy-MM-dd');
    });

    let currentBalance = 0;
    
    // Calculate initial balance before the 14 days period
    const beforePeriod = transactions.filter(t => t.date < days[0]);
    currentBalance = beforePeriod.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);

    return days.map(day => {
      const dayTransactions = transactions.filter(t => t.date === day);
      const dayNet = dayTransactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
      currentBalance += dayNet;
      
      return {
        date: format(parseISO(day), 'MMM dd'),
        balance: currentBalance
      };
    });
  }, [transactions]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Balance Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                  borderColor: isDarkMode ? '#374151' : '#e5e7eb',
                  color: isDarkMode ? '#f9fafb' : '#111827',
                  borderRadius: '0.5rem'
                }}
                formatter={(value: number) => [`₹${value}`, 'Balance']}
              />
              <Line 
                type="monotone" 
                dataKey="balance" 
                stroke="#111827" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 6, fill: '#111827' }}
                style={{
                  stroke: isDarkMode ? '#f9fafb' : '#111827',
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
