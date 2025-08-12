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
      currentStock: z.number().describe('The current stock level of the product.'),
      restockThreshold: z.number().describe('The minimum stock level before a restock is suggested.'),
      predictedDemand: z.number().describe('The predicted demand for the product.'),
      expiryDate: z.string().describe("The expiration date of the product lot in YYYY-MM-DD format."),
    })
  ).describe('An array of product objects with their current stock, restock threshold, predicted demand, and expiry date.'),
});
export type GenerateRestockSuggestionsInput = z.infer<typeof GenerateRestockSuggestionsInputSchema>;

const GenerateRestockSuggestionsOutputSchema = z.array(
  z.object({
    productId: z.string().describe('The unique identifier for the product.'),
    suggestedRestockQuantity: z.number().describe('The suggested restock quantity to meet demand and maintain optimal stock levels.'),
    reason: z.string().describe('The reason for the suggested restock quantity, including the predicted demand, current stock, restock threshold, and expiry date.'),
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
  prompt: `You are an AI assistant that helps retail store managers determine optimal restock quantities for their products. You have knowledge of all products available in the retail market.

Given the following products with their current stock, restock threshold, predicted demand, and expiry date, suggest a restock quantity for each product.
Explain the reasoning behind each suggested quantity. Consider the predicted demand, current stock, restock threshold, and how close the expiry date is when making your suggestion.
Prioritize suggesting a restock for items that are expiring soon, even if they are not below the threshold, to encourage selling them faster. Today's date is {{currentDate}}.

Products:
{{#each products}}
- Product ID: {{productId}}
  - Current Stock: {{currentStock}}
  - Restock Threshold: {{restockThreshold}}
  - Predicted Demand: {{predictedDemand}}
  - Expiry Date: {{expiryDate}}
{{/each}}

Output the suggestions in a JSON array.
Each object in the array should contain the product ID, suggested restock quantity, and a brief explanation.
`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const generateRestockSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateRestockSuggestionsFlow',
    inputSchema: GenerateRestockSuggestionsInputSchema,
    outputSchema: GenerateRestockSuggestionsOutputSchema,
  },
  async input => {
    const currentDate = new Date().toISOString().split('T')[0];
    const {output} = await prompt({...input, currentDate});
    return output!;
  }
);
