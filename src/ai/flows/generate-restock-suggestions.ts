// src/ai/flows/generate-restock-suggestions.ts
'use server';

/**
 * @fileOverview AI-powered restock quantity suggestion flow.
 *
 * - generateRestockSuggestions - A function that suggests restock quantities for products.
 * - GenerateRestockSuggestionsInput - The input type for the generateRestockSuggestions function.
 * - GenerateRestockSuggestionsOutput - The return type for the generateRestockSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRestockSuggestionsInputSchema = z.object({
  products: z.array(
    z.object({
      productId: z.string().describe('The unique identifier for the product.'),
      productName: z.string().describe('The name of the product.'),
      currentStock: z.number().describe('The current stock level of the product.'),
      restockThreshold: z.number().describe('The minimum stock level before a restock is suggested.'),
      salesData: z.array(z.object({
        month: z.string(),
        sales: z.number(),
      })).describe('An array of the last 6 months of sales data.')
    })
  ).describe('An array of product objects with their current stock, restock threshold, and recent sales data.'),
});
export type GenerateRestockSuggestionsInput = z.infer<typeof GenerateRestockSuggestionsInputSchema>;

const GenerateRestockSuggestionsOutputSchema = z.array(
  z.object({
    productId: z.string().describe('The unique identifier for the product.'),
    suggestedRestockQuantity: z.number().describe('The suggested restock quantity to meet demand and maintain optimal stock levels.'),
    reason: z.string().describe('The reason for the suggested restock quantity, including an analysis of sales data and stock levels.'),
  })
);
export type GenerateRestockSuggestionsOutput = z.infer<typeof GenerateRestockSuggestionsOutputSchema>;

export async function generateRestockSuggestions(input: GenerateRestockSuggestionsInput): Promise<GenerateRestockSuggestionsOutput> {
  return generateRestockSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRestockSuggestionsPrompt',
  input: {schema: GenerateRestockSuggestionsInputSchema},
  output: {schema: GenerateRestockSuggestionsOutputSchema},
  prompt: `You are an expert botanist specializing diagnosing plant illnesses.

You will use this information to diagnose the plant, and any issues it has. You will make a determination as to whether the plant is healthy or not, and what is wrong with it, and set the isHealthy output field appropriately.

Use the following as the primary source of information about the plant.

Description: {{{description}}}
Photo: {{media url=photoDataUri}}`,
});

const generateRestockSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateRestockSuggestionsFlow',
    inputSchema: GenerateRestockSuggestionsInputSchema,
    outputSchema: GenerateRestockSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
