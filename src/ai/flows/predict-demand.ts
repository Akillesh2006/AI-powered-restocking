// predict-demand.ts
'use server';

/**
 * @fileOverview Predicts product demand based on historical data using AI.
 *
 * - predictDemand - A function that handles the demand prediction process.
 * - PredictDemandInput - The input type for the predictDemand function.
 * - PredictDemandOutput - The return type for the predictDemand function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictDemandInputSchema = z.object({
  productId: z.string().describe('The ID of the product to predict demand for.'),
  historicalData: z.string().describe('Historical sales data for the product in JSON format.'),
});
export type PredictDemandInput = z.infer<typeof PredictDemandInputSchema>;

const PredictDemandOutputSchema = z.object({
  predictedDemand: z.number().describe('The predicted demand for the product.'),
  explanation: z.string().describe('An explanation of the prediction.'),
});
export type PredictDemandOutput = z.infer<typeof PredictDemandOutputSchema>;

export async function predictDemand(input: PredictDemandInput): Promise<PredictDemandOutput> {
  return predictDemandFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictDemandPrompt',
  input: {schema: PredictDemandInputSchema},
  output: {schema: PredictDemandOutputSchema},
  prompt: `You are an AI demand forecasting expert. Given the following product ID and historical sales data, predict the demand for the next period and provide a brief explanation of your prediction.\n\nProduct ID: {{{productId}}}\nHistorical Data: {{{historicalData}}}\n\nPredicted Demand: \nExplanation: `,
});

const predictDemandFlow = ai.defineFlow(
  {
    name: 'predictDemandFlow',
    inputSchema: PredictDemandInputSchema,
    outputSchema: PredictDemandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
