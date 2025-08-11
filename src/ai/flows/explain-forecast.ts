// src/ai/flows/explain-forecast.ts
'use server';

/**
 * @fileOverview Explains the factors influencing the AI's demand forecast.
 *
 * - explainForecast - A function that explains the demand forecast.
 * - ExplainForecastInput - The input type for the explainForecast function.
 * - ExplainForecastOutput - The return type for the explainForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainForecastInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  forecastData: z.string().describe('The demand forecast data as a JSON string.'),
  historicalSalesData: z.string().describe('Historical sales data as a JSON string.'),
});
export type ExplainForecastInput = z.infer<typeof ExplainForecastInputSchema>;

const ExplainForecastOutputSchema = z.object({
  explanation: z.string().describe('A short explanation of the factors influencing the demand forecast.'),
});
export type ExplainForecastOutput = z.infer<typeof ExplainForecastOutputSchema>;

export async function explainForecast(input: ExplainForecastInput): Promise<ExplainForecastOutput> {
  return explainForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainForecastPrompt',
  input: {schema: ExplainForecastInputSchema},
  output: {schema: ExplainForecastOutputSchema},
  prompt: `You are an AI assistant helping store managers understand demand forecasts.

You will receive the product name, demand forecast data, and historical sales data.

Based on this information, provide a short explanation of the factors influencing the AI's demand forecast.

Product Name: {{productName}}
Forecast Data: {{forecastData}}
Historical Sales Data: {{historicalSalesData}}

Explanation:`,
});

const explainForecastFlow = ai.defineFlow(
  {
    name: 'explainForecastFlow',
    inputSchema: ExplainForecastInputSchema,
    outputSchema: ExplainForecastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
