// A Genkit flow to summarize search results using an AI model.

'use server';

/**
 * @fileOverview Summarizes search results using AI.
 *
 * - aiSearchSummarization - A function that handles the AI summarization of search results.
 * - AiSearchSummarizationInput - The input type for the aiSearchSummarization function.
 * - AiSearchSummarizationOutput - The return type for the aiSearchSummarization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSearchSummarizationInputSchema = z.object({
  query: z.string().describe('The search query to summarize results for.'),
  searchResults: z.string().describe('The search results to summarize.'),
});
export type AiSearchSummarizationInput = z.infer<
  typeof AiSearchSummarizationInputSchema
>;

const AiSearchSummarizationOutputSchema = z.object({
  summary: z.string().describe('The summarized search results.'),
});
export type AiSearchSummarizationOutput = z.infer<
  typeof AiSearchSummarizationOutputSchema
>;

export async function aiSearchSummarization(
  input: AiSearchSummarizationInput
): Promise<AiSearchSummarizationOutput> {
  return aiSearchSummarizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSearchSummarizationPrompt',
  input: {schema: AiSearchSummarizationInputSchema},
  output: {schema: AiSearchSummarizationOutputSchema},
  prompt: `Summarize the following search results for the query "{{query}}":\n\n{{searchResults}}`,
});

const aiSearchSummarizationFlow = ai.defineFlow(
  {
    name: 'aiSearchSummarizationFlow',
    inputSchema: AiSearchSummarizationInputSchema,
    outputSchema: AiSearchSummarizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
