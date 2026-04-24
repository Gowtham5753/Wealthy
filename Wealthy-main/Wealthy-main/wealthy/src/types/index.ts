export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string; // ISO string
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export type Role = 'viewer' | 'admin';

export interface FilterState {
  searchTerm: string;
  filterType: string;
  sortOrder: 'desc' | 'asc';
}

export interface FinanceState {
  transactions: Transaction[];
  role: Role;
  isDarkMode: boolean;
  filters: FilterState;
}
