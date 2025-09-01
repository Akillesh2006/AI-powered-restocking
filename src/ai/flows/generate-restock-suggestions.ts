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
  prompt: `You are an AI assistant that helps retail store managers determine optimal restock quantities for their products.

For each product provided, you must analyze its unique sales data to predict future demand and suggest a restock quantity.
Your analysis for each product should be based entirely on the sales data provided for that specific product.
Consider sales trends over the past few months, but place more weight on the most recent month's performance to determine current demand.
Explain the reasoning behind each suggested quantity, referencing the sales data in your explanation.

Products:
{{#each products}}
- Product ID: {{productId}}
  - Product Name: {{productName}}
  - Current Stock: {{currentStock}}
  - Restock Threshold: {{restockThreshold}}
  - Sales Data: {{json salesData}}
{{/each}}

Output the suggestions in a JSON array.
Each object in the array should contain the product ID, suggested restock quantity, and a brief explanation based on your analysis of its sales data.
`,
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
