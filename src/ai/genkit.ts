/**
 * @fileoverview This file contains the Genkit AI configuration.
 */
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { nextPlugin } from '@genkit-ai/next';

export const ai = genkit({
  plugins: [nextPlugin(), googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
