'use server';
/**
 * @fileOverview Categorizes digital activities as productive, neutral, or distracting.
 *
 * - categorizeActivity - A function that categorizes a digital activity.
 * - CategorizeActivityInput - The input type for the categorizeActivity function.
 * - CategorizeActivityResult - The return type for the categorizeActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeActivityInputSchema = z.object({
  activity: z.string().describe('The digital activity to categorize (e.g., using Slack for work, browsing social media, watching a movie).'),
  platform: z.string().describe('The platform or application where the activity takes place (e.g., Slack, Instagram, Netflix).'),
});
export type CategorizeActivityInput = z.infer<typeof CategorizeActivityInputSchema>;

const CategorizeActivityResultSchema = z.object({
  category: z.enum(['productive', 'neutral', 'distracting']).describe('The category of the digital activity.'),
  reason: z.string().describe('The reason for the categorization.'),
});
export type CategorizeActivityResult = z.infer<typeof CategorizeActivityResultSchema>;

export async function categorizeActivity(input: CategorizeActivityInput): Promise<CategorizeActivityResult> {
  return categorizeActivityFlow(input);
}

const categorizeActivityPrompt = ai.definePrompt({
  name: 'categorizeActivityPrompt',
  input: {schema: CategorizeActivityInputSchema},
  output: {schema: CategorizeActivityResultSchema},
  prompt: `You are an AI assistant that categorizes digital activities as productive, neutral, or distracting.

  Consider the activity and the platform to determine the most appropriate category and provide a brief reason for your choice.

  Activity: {{{activity}}}
  Platform: {{{platform}}}
  `,
});

const categorizeActivityFlow = ai.defineFlow(
  {
    name: 'categorizeActivityFlow',
    inputSchema: CategorizeActivityInputSchema,
    outputSchema: CategorizeActivityResultSchema,
  },
  async input => {
    const {output} = await categorizeActivityPrompt(input);
    return output!;
  }
);
