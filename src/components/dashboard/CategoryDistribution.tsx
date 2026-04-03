"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/lib/utils';

interface CategoryProps {
  categoryWiseTotals: Record<string, number>;
  totalExpense: number;
}

export default function CategoryDistribution({ categoryWiseTotals, totalExpense }: CategoryProps) {
  const categories = Object.entries(categoryWiseTotals)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return (
    <Card className="border-2 shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline font-bold text-lg">Top Spending</CardTitle>
        <CardDescription>Distribution across categories</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        {categories.length > 0 ? categories.map((cat) => (
          <div key={cat.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-muted-foreground">{cat.name}</span>
              <span className="font-bold">{formatCurrency(cat.amount)}</span>
            </div>
            <Progress value={(cat.amount / (totalExpense || 1)) * 100} className="h-1.5" />
          </div>
        )) : (
          <div className="flex items-center justify-center h-[200px] text-muted-foreground italic">
            No spending data yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
