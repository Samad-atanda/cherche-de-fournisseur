'use server';

import { translateProductDescription, type TranslateProductDescriptionInput } from '@/ai/flows/translate-product-descriptions';

export async function translateDescriptionAction(input: TranslateProductDescriptionInput) {
  try {
    const result = await translateProductDescription(input);
    return result.translatedText;
  } catch (error) {
    console.error("Translation failed:", error);
    return 'Error: Could not translate description at this time. Please try again later.';
  }
}
