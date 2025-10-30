import { config } from 'dotenv';
config();

import '@/ai/flows/translate-product-descriptions.ts';
import '@/ai/flows/generate-product-description.ts';
import '@/ai/flows/improve-product-description.ts';