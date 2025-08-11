import { config } from 'dotenv';
config();

import '@/ai/flows/generate-restock-suggestions.ts';
import '@/ai/flows/explain-forecast.ts';
import '@/ai/flows/predict-demand.ts';