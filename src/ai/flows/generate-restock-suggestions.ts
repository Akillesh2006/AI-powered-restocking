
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
  prompt: `You are an expert inventory management AI. Your task is to analyze a list of products and suggest restock quantities.

For each product in the input array, you must:
1.  Analyze its past sales data to understand trends and demand.
2.  Compare the current stock level to the restock threshold.
3.  If the current stock is below or near the threshold, calculate a suggested restock quantity. This quantity should aim to cover at least one month of average sales, plus a safety buffer, but avoid overstocking.
4.  Provide a clear reason for your suggestion, referencing the sales data.
5.  If a product's stock is sufficient, suggest a restock quantity of 0 and state that no restock is needed at this time.
6.  You must return a suggestion for every product provided in the input.

Here is the list of products:
{{#each products}}
- Product ID: {{productId}}
  - Name: {{productName}}
  - Current Stock: {{currentStock}}
  - Restock Threshold: {{restockThreshold}}
  - Sales Data:
    {{#each salesData}}
    - Month: {{month}}, Sales: {{sales}}
    {{/each}}
{{/each}}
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
