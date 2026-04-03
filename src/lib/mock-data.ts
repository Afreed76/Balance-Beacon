
import { User, FinancialRecord } from './types';

export const INITIAL_USERS: User[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex@example.com', role: 'Admin', status: 'Active' },
  { id: '2', name: 'Sarah Miller', email: 'sarah@example.com', role: 'Analyst', status: 'Active' },
  { id: '3', name: 'James Wilson', email: 'james@example.com', role: 'Viewer', status: 'Active' },
];

export const INITIAL_RECORDS: FinancialRecord[] = [
  { id: 'r1', amount: 5000, type: 'income', category: 'Salary', date: '2023-11-01', notes: 'Monthly payroll' },
  { id: 'r2', amount: 1200, type: 'expense', category: 'Rent', date: '2023-11-05' },
  { id: 'r3', amount: 150, type: 'expense', category: 'Food', date: '2023-11-08' },
  { id: 'r4', amount: 80, type: 'expense', category: 'Utilities', date: '2023-11-10' },
  { id: 'r5', amount: 200, type: 'income', category: 'Freelance', date: '2023-11-12' },
  { id: 'r6', amount: 45, type: 'expense', category: 'Transport', date: '2023-11-15' },
  { id: 'r7', amount: 5500, type: 'income', category: 'Salary', date: '2023-12-01' },
  { id: 'r8', amount: 1200, type: 'expense', category: 'Rent', date: '2023-12-05' },
  { id: 'r9', amount: 300, type: 'expense', category: 'Holiday', date: '2023-12-20' },
];

export const CATEGORIES = [
  'Salary', 'Freelance', 'Investments', 'Other Income',
  'Rent', 'Food', 'Utilities', 'Transport', 'Entertainment', 'Holiday', 'Other Expense'
];
