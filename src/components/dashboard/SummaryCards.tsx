"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Scale } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

interface SummaryProps {
  income: number;
  expense: number;
  balance: number;
}

export default function SummaryCards({ income, expense, balance }: SummaryProps) {
  const cards = [
    {
      title: 'Total Income',
      value: income,
      icon: TrendingUp,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
    },
    {
      title: 'Total Expenses',
      value: expense,
      icon: TrendingDown,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-100',
    },
    {
      title: 'Net Balance',
      value: balance,
      icon: Scale,
      color: balance >= 0 ? 'text-primary' : 'text-rose-600',
      bgColor: balance >= 0 ? 'bg-primary/5' : 'bg-rose-50',
      borderColor: balance >= 0 ? 'border-primary/10' : 'border-rose-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <Card key={card.title} className={cn("overflow-hidden border-2 shadow-sm transition-all hover:shadow-md", card.borderColor)}>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={cn("p-2 rounded-lg", card.bgColor)}>
              <card.icon className={cn("h-4 w-4", card.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline space-x-1">
              <span className={cn("text-2xl font-bold font-headline tracking-tight", card.color)}>
                {formatCurrency(card.value)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Updated just now
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
