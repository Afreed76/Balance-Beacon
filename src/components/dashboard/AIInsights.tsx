
"use client"

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, BrainCircuit, ChevronRight, Loader2, Lightbulb } from 'lucide-react';
import { generateFinancialInsights, FinancialInsightOutput } from '@/ai/flows/generate-financial-insights';
import { FinancialRecord, DashboardSummary } from '@/lib/types';

interface AIInsightsProps {
  records: FinancialRecord[];
  summary: DashboardSummary;
}

export default function AIInsights({ records, summary }: AIInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<FinancialInsightOutput | null>(null);

  const getInsights = async () => {
    setLoading(true);
    try {
      const result = await generateFinancialInsights({
        financialRecords: records.map(r => ({
          ...r,
          date: new Date(r.date).toISOString()
        })),
        dashboardSummary: {
          totalIncome: summary.totalIncome,
          totalExpense: summary.totalExpense,
          netBalance: summary.netBalance,
          categoryWiseTotals: summary.categoryWiseTotals,
        },
        userPreferences: {
          financialGoal: "Increase savings and reduce unnecessary food spending",
          riskTolerance: "medium"
        }
      });
      setInsight(result);
    } catch (error) {
      console.error("AI Insight Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-2 border-primary/20 bg-primary/5 shadow-md overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Sparkles className="h-24 w-24 text-primary" />
      </div>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-primary" />
          <CardTitle className="font-headline font-bold text-lg">AI Financial Advisor</CardTitle>
        </div>
        {!insight && !loading && (
          <Button size="sm" onClick={getInsights} className="gap-2 shadow-sm">
            Generate Insights
          </Button>
        )}
      </CardHeader>
      <CardContent className="min-h-[100px] flex flex-col items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-2 text-primary">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="text-sm font-medium animate-pulse">Analyzing your finances...</span>
          </div>
        ) : insight ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white/80 p-4 rounded-xl border-l-4 border-primary shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Overview</h4>
              <p className="text-sm leading-relaxed">{insight.insights}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" /> Spending Tips
                </h4>
                <ul className="space-y-2">
                  {insight.spendingRecommendations.map((tip, i) => (
                    <li key={i} className="text-sm flex gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1">
                  <Lightbulb className="h-3 w-3" /> Saving Hacks
                </h4>
                <ul className="space-y-2">
                  {insight.savingTips.map((tip, i) => (
                    <li key={i} className="text-sm flex gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground hover:bg-white" onClick={() => setInsight(null)}>
              Dismiss
            </Button>
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground italic">
              Get personalized AI analysis of your spending habits and financial health.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
