'use server';
/**
 * @fileOverview An AI flow for generating product demand forecasts.
 *
 * - demandForecast - A function that predicts demand and suggests restock quantities.
 * - DemandForecastInput - The input type for the demandForecast function.
 * - DemandForecastOutput - The return type for the demandForecast function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { gemini15Flash } from '@genkit-ai/googleai';

// We can just use the existing Product type for input, but let's define a Zod schema for validation.
const DemandForecastInputSchema = z.object({
  id: z.string(),
  name: z.string(),
  sku: z.string(),
  stock: z.number(),
  threshold: z.number(),
  expiryDate: z.string(),
  category: z.string(),
  supplier: z.string(),
  unitPrice: z.number(),
  description: z.string().optional(),
  salesData: z.array(z.object({
    month: z.string(),
    sales: z.number(),
    stock: z.number(),
  })).optional(),
});
export type DemandForecastInput = z.infer<typeof DemandForecastInputSchema>;


const DemandForecastOutputSchema = z.object({
  demand: z.number().describe('The predicted demand for the next 30 days.'),
  quantity: z.number().describe('The suggested quantity to restock.'),
  optimalStock: z.number().describe('The optimal stock level to maintain.'),
  reasoning: z.string().describe('The reasoning behind the suggestion.'),
});
export type DemandForecastOutput = z.infer<typeof DemandForecastOutputSchema>;

const demandForecastFlow = ai.defineFlow(
    {
      name: 'demandForecastFlow',
      inputSchema: DemandForecastInputSchema,
      outputSchema: DemandForecastOutputSchema,
    },
    async (input) => {
        const prompt = ai.definePrompt({
            name: 'demandForecastPrompt',
            model: gemini15Flash,
            input: { schema: DemandForecastInputSchema },
            output: { schema: DemandForecastOutputSchema },
            prompt: `You are an expert inventory management analyst for a retail store.
Your task is to predict the demand for a product for the next 30 days and suggest a restock quantity.

Analyze the provided product data, paying close attention to the historical sales data to identify trends.

Product Information:
- Name: {{{name}}}
- SKU: {{{sku}}}
- Current Stock: {{{stock}}}
- Restock Threshold: {{{threshold}}}
- Category: {{{category}}}
- Historical Sales Data (sales and stock levels over past months):
{{#each salesData}}
  - Month: {{month}}, Sales: {{sales}}, Stock at month end: {{stock}}
{{/each}}

Based on this data, provide the following:
1.  **demand**: Predict the total sales demand for this specific product for the next 30 days.
2.  **optimalStock**: Calculate the optimal stock level. This should be the predicted 30-day demand plus a safety buffer (e.g., 15-20% of predicted demand, or one week's worth of sales).
3.  **quantity**: Calculate the suggested restock quantity to reach the optimal stock level. This is \`optimalStock - currentStock\`. If the current stock is already above the optimal level, this should be 0.
4.  **reasoning**: Briefly explain your reasoning. Mention the sales trend you observed and how you arrived at the suggested quantity. For example: "Based on increasing sales over the past three months, I predict a demand of X units. To maintain a healthy stock level, I recommend ordering Y units."`,
        });

      const { output } = await prompt(input);
      return output!;
    }
);

export async function demandForecast(input: DemandForecastInput): Promise<DemandForecastOutput> {
    return demandForecastFlow(input);
}
