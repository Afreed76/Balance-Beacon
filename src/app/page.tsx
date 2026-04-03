"use client"

import { useFinanceStore } from '@/hooks/use-finance-store';
import Navbar from '@/components/layout/Navbar';
import SummaryCards from '@/components/dashboard/SummaryCards';
import TransactionChart from '@/components/dashboard/TransactionChart';
import CategoryDistribution from '@/components/dashboard/CategoryDistribution';
import AIInsights from '@/components/dashboard/AIInsights';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowRight, Wallet, History, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const { records, currentUserRole, summary } = useFinanceStore();

  const showAnalytics = currentUserRole !== 'Viewer';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-headline font-black tracking-tight text-primary">Financial Overview</h1>
            <p className="text-muted-foreground">Welcome back. Here is what's happening with your money.</p>
          </div>
          <Button asChild className="gap-2 shadow-sm rounded-xl">
            <Link href="/records">
              <Wallet className="h-4 w-4" />
              Manage Records
            </Link>
          </Button>
        </div>

        <SummaryCards 
          income={summary.totalIncome} 
          expense={summary.totalExpense} 
          balance={summary.netBalance} 
        />

        {showAnalytics ? (
          <>
            <AIInsights records={records} summary={summary} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <TransactionChart data={summary.monthlyTrends} />
              <CategoryDistribution 
                categoryWiseTotals={summary.categoryWiseTotals} 
                totalExpense={summary.totalExpense} 
              />
            </div>
          </>
        ) : (
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="flex items-center gap-4 py-6">
              <AlertCircle className="h-6 w-6 text-amber-600" />
              <div>
                <p className="font-bold text-amber-900">Analytics Restricted</p>
                <p className="text-sm text-amber-700">Detailed charts and AI insights are available for Analyst and Admin roles.</p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-8">
          <Card className="border-2 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-primary" />
                <CardTitle className="font-headline font-bold text-lg">Recent Activity</CardTitle>
              </div>
              <Button variant="ghost" asChild className="text-xs gap-1">
                <Link href="/records">
                  View All <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {summary.recentTransactions.length > 0 ? summary.recentTransactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="text-sm font-medium">{tx.date}</TableCell>
                      <TableCell>{tx.category}</TableCell>
                      <TableCell>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          tx.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {tx.type}
                        </span>
                      </TableCell>
                      <TableCell className={`text-right font-bold ${
                        tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                      }`}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground italic">
                        No transactions found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <footer className="py-6 border-t bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Balance Beacon. Built for Financial Clarity.
        </div>
      </footer>
    </div>
  );
}
