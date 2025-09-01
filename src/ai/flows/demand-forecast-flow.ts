
'use server';
/**
 * @fileOverview A demand forecasting AI agent.
 *
 * - demandForecast - A function that handles the demand forecasting process.
 * - DemandForecastInput - The input type for the demandForecast function.
 * - DemandForecastOutput - The return type for the demandForecast function.
 */

import { ai } from '@/ai/genkit';
import type { Product } from '@/lib/types';
import { z } from 'zod';

const SalesHistorySchema = z.object({
  month: z.string().describe('The month of the sales data.'),
  sales: z.number().describe('The number of units sold in that month.'),
});

const DemandForecastInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  currentStock: z.number().describe('The current stock level of the product.'),
  salesHistory: z
    .array(SalesHistorySchema)
    .describe('The last 6 months of sales data for the product.'),
});
export type DemandForecastInput = z.infer<typeof DemandForecastInputSchema>;

const DemandForecastOutputSchema = z.object({
  predictedDemand: z
    .number()
    .describe(
      'The predicted number of units that will be sold in the next 30 days.'
    ),
  suggestedRestockQuantity: z
    .number()
    .describe(
      'The suggested number of units to restock to meet demand and maintain a safety buffer.'
    ),
  reasoning: z
    .string()
    .describe('A brief explanation for the restock suggestion.'),
});
export type DemandForecastOutput = z.infer<typeof DemandForecastOutputSchema>;

export async function demandForecast(
  product: Product
): Promise<DemandForecastOutput> {
  const salesHistory =
    product.salesData?.map(({ month, sales }) => ({ month, sales })) || [];

  return demandForecastFlow({
    productName: product.name,
    currentStock: product.stock,
    salesHistory,
  });
}

const prompt = ai.definePrompt({
  name: 'demandForecastPrompt',
  input: { schema: DemandForecastInputSchema },
  output: { schema: DemandForecastOutputSchema },
  prompt: `You are an expert inventory management analyst for a retail store.
Your task is to predict the demand for a product for the next 30 days and suggest a restock quantity.

Analyze the provided sales history to identify trends, seasonality, and overall sales velocity.

Product Information:
- Name: {{{productName}}}
- Current Stock: {{{currentStock}}}

Sales History (last 6 months):
{{#each salesHistory}}
- {{month}}: {{sales}} units sold
{{/each}}

Based on your analysis of the sales data, provide the following:
1.  **Predicted Demand**: Estimate the total number of units that will be sold in the next 30 days.
2.  **Suggested Restock Quantity**: Calculate the number of units to order. This should be enough to cover the predicted demand plus a reasonable safety stock (e.g., 2 weeks of average sales). The goal is to avoid stockouts without overstocking.
3.  **Reasoning**: Briefly explain your reasoning behind the prediction and suggestion. Mention any trends you observed in the data.`,
});

export const demandForecastFlow = ai.defineFlow(
  {
    name: 'demandForecastFlow',
    inputSchema: DemandForecastInputSchema,
    outputSchema: DemandForecastOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
