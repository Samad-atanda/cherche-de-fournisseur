'use server';

/**
 * @fileOverview A flow to improve product descriptions using AI.
 *
 * This file defines a Genkit flow that takes a product description as input and uses an AI model to improve it.
 * It exports:
 *   - improveProductDescription: The main function to call to improve a product description.
 *   - ImproveProductDescriptionInput: The input type for the improveProductDescription function.
 *   - ImproveProductDescriptionOutput: The output type for the improveProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveProductDescriptionInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The product description to improve.'),
  language: z.string().describe('The language of the product description.'),
});
export type ImproveProductDescriptionInput = z.infer<
  typeof ImproveProductDescriptionInputSchema
>;

const ImproveProductDescriptionOutputSchema = z.object({
  improvedProductDescription: z
    .string()
    .describe('The improved product description.'),
});
export type ImproveProductDescriptionOutput = z.infer<
  typeof ImproveProductDescriptionOutputSchema
>;

export async function improveProductDescription(
  input: ImproveProductDescriptionInput
): Promise<ImproveProductDescriptionOutput> {
  return improveProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveProductDescriptionPrompt',
  input: {schema: ImproveProductDescriptionInputSchema},
  output: {schema: ImproveProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in writing compelling product descriptions.

  Please improve the following product description to be more engaging and persuasive, while keeping the content accurate and relevant.
  The product description is written in {{language}}.

  Original Product Description: {{{productDescription}}}

  Improved Product Description:`,config: {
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

const improveProductDescriptionFlow = ai.defineFlow(
  {
    name: 'improveProductDescriptionFlow',
    inputSchema: ImproveProductDescriptionInputSchema,
    outputSchema: ImproveProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
