
"use client"

import { useState, useEffect } from 'react';
import { FinancialRecord, User, UserRole, DashboardSummary } from '@/lib/types';
import { INITIAL_RECORDS, INITIAL_USERS } from '@/lib/mock-data';

// Singleton-like state for demo purposes
let recordsState = [...INITIAL_RECORDS];
let usersState = [...INITIAL_USERS];
let currentRoleState: UserRole = 'Admin';

export function useFinanceStore() {
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(currentRoleState);

  useEffect(() => {
    setRecords([...recordsState]);
    setUsers([...usersState]);
  }, []);

  const addRecord = (record: Omit<FinancialRecord, 'id'>) => {
    const newRecord = { ...record, id: Math.random().toString(36).substr(2, 9) };
    recordsState = [newRecord, ...recordsState];
    setRecords([...recordsState]);
  };

  const updateRecord = (id: string, updated: Partial<FinancialRecord>) => {
    recordsState = recordsState.map(r => r.id === id ? { ...r, ...updated } : r);
    setRecords([...recordsState]);
  };

  const deleteRecord = (id: string) => {
    recordsState = recordsState.filter(r => r.id !== id);
    setRecords([...recordsState]);
  };

  const addUser = (user: Omit<User, 'id'>) => {
    const newUser = { ...user, id: Math.random().toString(36).substr(2, 9) };
    usersState = [...usersState, newUser];
    setUsers([...usersState]);
  };

  const updateUser = (id: string, updated: Partial<User>) => {
    usersState = usersState.map(u => u.id === id ? { ...u, ...updated } : u);
    setUsers([...usersState]);
  };

  const deleteUser = (id: string) => {
    usersState = usersState.filter(u => u.id !== id);
    setUsers([...usersState]);
  };

  const switchRole = (role: UserRole) => {
    currentRoleState = role;
    setCurrentUserRole(role);
  };

  const getDashboardSummary = (): DashboardSummary => {
    const income = records.filter(r => r.type === 'income').reduce((sum, r) => sum + r.amount, 0);
    const expense = records.filter(r => r.type === 'expense').reduce((sum, r) => sum + r.amount, 0);
    
    const categoryTotals: Record<string, number> = {};
    records.forEach(r => {
      categoryTotals[r.category] = (categoryTotals[r.category] || 0) + r.amount;
    });

    const monthlyData: Record<string, { income: number; expense: number }> = {};
    records.forEach(r => {
      const month = new Date(r.date).toLocaleString('default', { month: 'short' });
      if (!monthlyData[month]) monthlyData[month] = { income: 0, expense: 0 };
      if (r.type === 'income') monthlyData[month].income += r.amount;
      else monthlyData[month].expense += r.amount;
    });

    const monthlyTrends = Object.entries(monthlyData).map(([month, data]) => ({
      month,
      ...data
    })).sort((a, b) => {
        // Simple sort by month - for a real app we'd use full date objects
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return months.indexOf(a.month) - months.indexOf(b.month);
    });

    return {
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense,
      categoryWiseTotals: categoryTotals,
      monthlyTrends,
      recentTransactions: records.slice(0, 5)
    };
  };

  return {
    records,
    users,
    currentUserRole,
    addRecord,
    updateRecord,
    deleteRecord,
    addUser,
    updateUser,
    deleteUser,
    switchRole,
    summary: getDashboardSummary()
  };
}
