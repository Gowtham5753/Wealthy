import { Transaction } from '../types';
import { subDays, format } from 'date-fns';

const today = new Date();

export const initialTransactions: Transaction[] = [
  { id: '1', date: "2026-04-01", amount: 5000, type: "income", category: "Salary", description: "Monthly Salary" },
  { id: '2', date: "2026-04-02", amount: 200, type: "expense", category: "Food", description: "Groceries" },
  { id: '3', date: "2026-04-03", amount: 150, type: "expense", category: "Transport", description: "Bus pass" },
  { id: '4', date: "2026-04-04", amount: 1200, type: "expense", category: "Housing", description: "Rent" },
  { id: '5', date: "2026-04-05", amount: 300, type: "expense", category: "Shopping", description: "Clothes" },
  { id: '6', date: "2026-04-06", amount: 800, type: "income", category: "Freelance", description: "Project payment" },
  { id: '7', date: "2026-04-07", amount: 100, type: "expense", category: "Utilities", description: "Electricity" },
  { id: '8', date: "2026-04-08", amount: 250, type: "expense", category: "Food", description: "Dinner" },
  { id: '9', date: "2026-04-09", amount: 400, type: "expense", category: "Entertainment", description: "Concert tickets" },
  { id: '10', date: "2026-04-10", amount: 700, type: "income", category: "Part-time", description: "Weekend job" },
  { id: '11', date: "2026-04-11", amount: 180, type: "expense", category: "Transport", description: "Gas" },
  { id: '12', date: "2026-04-12", amount: 220, type: "expense", category: "Food", description: "Lunch" }
];

export const categories = {
  income: ['Salary', 'Freelance', 'Part-time', 'Investments', 'Other'],
  expense: ['Housing', 'Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Healthcare', 'Other']
};
