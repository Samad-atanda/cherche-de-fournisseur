'use server';

/**
 * @fileOverview This file defines a Genkit flow for translating product descriptions into different languages using an AI-powered translation tool.
 *
 * - translateProductDescription - A function that translates product descriptions.
 * - TranslateProductDescriptionInput - The input type for the translateProductDescription function.
 * - TranslateProductDescriptionOutput - The return type for the translateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateProductDescriptionInputSchema = z.object({
  text: z.string().describe('The text to translate (usually a product description).'),
  targetLanguage: z.string().describe('The target language for the translation (e.g., "fr", "de", "es").'),
});
export type TranslateProductDescriptionInput = z.infer<typeof TranslateProductDescriptionInputSchema>;

const TranslateProductDescriptionOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateProductDescriptionOutput = z.infer<typeof TranslateProductDescriptionOutputSchema>;

export async function translateProductDescription(input: TranslateProductDescriptionInput): Promise<TranslateProductDescriptionOutput> {
  return translateProductDescriptionFlow(input);
}

const translateProductDescriptionPrompt = ai.definePrompt({
  name: 'translateProductDescriptionPrompt',
  input: {schema: TranslateProductDescriptionInputSchema},
  output: {schema: TranslateProductDescriptionOutputSchema},
  prompt: `Translate the following text into {{targetLanguage}}:\n\n{{text}}`,
});

const translateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'translateProductDescriptionFlow',
    inputSchema: TranslateProductDescriptionInputSchema,
    outputSchema: TranslateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await translateProductDescriptionPrompt(input);
    return output!;
  }
);
