'use server';

/**
 * @fileOverview A deal categorization AI agent.
 *
 * - categorizeDeal - A function that handles the deal categorization process.
 * - CategorizeDealInput - The input type for the categorizeDeal function.
 * - CategorizeDealOutput - The return type for the categorizeDeal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeDealInputSchema = z.object({
  title: z.string().describe('The title of the deal.'),
  description: z.string().describe('A detailed description of the deal.'),
  price: z.number().describe('The current price of the item.'),
  discountPercentage: z
    .number()
    .describe('The discount percentage being offered.'),
});
export type CategorizeDealInput = z.infer<typeof CategorizeDealInputSchema>;

const CategorizeDealOutputSchema = z.object({
  category: z.string().describe('The category of the deal.'),
  tags: z.array(z.string()).describe('Relevant tags for the deal.'),
});
export type CategorizeDealOutput = z.infer<typeof CategorizeDealOutputSchema>;

export async function categorizeDeal(input: CategorizeDealInput): Promise<CategorizeDealOutput> {
  return categorizeDealFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeDealPrompt',
  input: {schema: CategorizeDealInputSchema},
  output: {schema: CategorizeDealOutputSchema},
  prompt: `You are an AI assistant specializing in categorizing deals.

  Given the following deal information, determine the most appropriate category and suggest relevant tags.

  Title: {{{title}}}
  Description: {{{description}}}
  Price: {{{price}}}
  Discount Percentage: {{{discountPercentage}}}

  Category: (Provide the single most relevant category for the deal)
  Tags: (Suggest a comma separated list of tags relevant to the deal)`,
});

const categorizeDealFlow = ai.defineFlow(
  {
    name: 'categorizeDealFlow',
    inputSchema: CategorizeDealInputSchema,
    outputSchema: CategorizeDealOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
