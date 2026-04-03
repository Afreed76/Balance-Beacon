'use server';
/**
 * @fileOverview A financial insight generator AI agent.
 *
 * - generateFinancialInsights - A function that handles the financial insight generation process.
 * - FinancialInsightInput - The input type for the generateFinancialInsights function.
 * - FinancialInsightOutput - The return type for the generateFinancialInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const FinancialRecordSchema = z.object({
  amount: z.number().describe('The amount of the financial record.'),
  type: z.enum(['income', 'expense']).describe('The type of the record: income or expense.'),
  category: z.string().describe('The category of the record (e.g., food, salary, rent).'),
  date: z.string().datetime().describe('The date of the record in ISO 8601 format.'),
  notes: z.string().optional().describe('Optional notes for the record.'),
});

const DashboardSummarySchema = z.object({
  totalIncome: z.number().describe('The total income.'),
  totalExpense: z.number().describe('The total expense.'),
  netBalance: z.number().describe('The net balance (total income - total expense).'),
  categoryWiseTotals: z.record(z.number()).describe('An object mapping categories to their total amounts.'),
});

const FinancialInsightInputSchema = z.object({
  financialRecords: z.array(FinancialRecordSchema).describe('A list of all financial records (income and expenses) for the user.'),
  dashboardSummary: DashboardSummarySchema.describe('Summary data for the user\'s financial dashboard.'),
  userPreferences: z.object({
    financialGoal: z.string().optional().describe('The user\'s current financial goal (e.g., saving for a house, reducing debt).'),
    riskTolerance: z.enum(['low', 'medium', 'high']).optional().describe('The user\'s risk tolerance for financial advice.'),
  }).optional().describe('Optional user preferences that can influence insights.'),
});
export type FinancialInsightInput = z.infer<typeof FinancialInsightInputSchema>;

// Output Schema
const FinancialInsightOutputSchema = z.object({
  insights: z.string().describe('A comprehensive overview of the user\'s financial situation, highlighting strengths and weaknesses.'),
  spendingRecommendations: z.array(z.string()).describe('Actionable advice on how to optimize spending habits.'),
  savingTips: z.array(z.string()).describe('Specific tips and strategies to increase savings.'),
});
export type FinancialInsightOutput = z.infer<typeof FinancialInsightOutputSchema>;

export async function generateFinancialInsights(input: FinancialInsightInput): Promise<FinancialInsightOutput> {
  return generateFinancialInsightsFlow(input);
}

const financialInsightPrompt = ai.definePrompt({
  name: 'financialInsightPrompt',
  input: { schema: FinancialInsightInputSchema },
  output: { schema: FinancialInsightOutputSchema },
  prompt: `You are an expert financial advisor. Your goal is to analyze the provided financial records and dashboard summaries for a user and generate personalized insights, actionable spending recommendations, and specific saving tips.\n\nAnalyze the user's financial data to identify patterns, areas for improvement, and potential risks. Consider their financial goal and risk tolerance if provided.\n\nFinancial Records:\n{{#each financialRecords}}\n  - Amount: {{this.amount}}, Type: {{this.type}}, Category: {{this.category}}, Date: {{this.date}}, Notes: {{this.notes}}\n{{/each}}\n\nDashboard Summary:\nTotal Income: {{dashboardSummary.totalIncome}}\nTotal Expense: {{dashboardSummary.totalExpense}}\nNet Balance: {{dashboardSummary.netBalance}}\nCategory-wise Totals:\n{{#each dashboardSummary.categoryWiseTotals}}\n  - {{ @key }}: {{ this }}\n{{/each}}\n\n{{#if userPreferences}}\n  User Preferences:\n  {{#if userPreferences.financialGoal}}\n    Financial Goal: {{{userPreferences.financialGoal}}}\n  {{/if}}\n  {{#if userPreferences.riskTolerance}}\n    Risk Tolerance: {{{userPreferences.riskTolerance}}}\n  {{/if}}\n{{/if}}\n\nBased on this data, provide:\n1.  A concise "insights" string that summarizes their financial health, highlights key trends, and identifies potential areas for concern or strength.\n2.  An array of "spendingRecommendations" strings, offering specific and actionable advice to improve their spending habits.\n3.  An array of "savingTips" strings, suggesting practical strategies to increase their savings.`,
});

const generateFinancialInsightsFlow = ai.defineFlow(
  {
    name: 'generateFinancialInsightsFlow',
    inputSchema: FinancialInsightInputSchema,
    outputSchema: FinancialInsightOutputSchema,
  },
  async (input) => {
    const {output} = await financialInsightPrompt(input);
    return output!;
  }
);
