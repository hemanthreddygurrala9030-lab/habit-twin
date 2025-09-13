'use server';

/**
 * @fileOverview AI flow to generate personalized insights based on user's digital habits.
 *
 * - generatePersonalizedInsights - A function that generates personalized insights.
 * - GeneratePersonalizedInsightsInput - The input type for the generatePersonalizedInsights function.
 * - GeneratePersonalizedInsightsOutput - The return type for the generatePersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedInsightsInputSchema = z.object({
  digitalFootprintAnalysis: z
    .string()
    .describe('A detailed analysis of the user\'s digital interactions across different platforms and applications.'),
  activityCategorization: z
    .string()
    .describe('Categorized activities (productive, neutral, distracting) with user feedback incorporated.'),
  timeAllocationVisualization: z
    .string()
    .describe('Visual representation of time spent on different digital activities.'),
  userGoals: z
    .string()
    .optional()
    .describe('User-defined goals for reducing distracting activities and increasing productive ones.'),
});
export type GeneratePersonalizedInsightsInput = z.infer<typeof GeneratePersonalizedInsightsInputSchema>;

const GeneratePersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights based on the user\'s digital habits.'),
});
export type GeneratePersonalizedInsightsOutput = z.infer<typeof GeneratePersonalizedInsightsOutputSchema>;

export async function generatePersonalizedInsights(
  input: GeneratePersonalizedInsightsInput
): Promise<GeneratePersonalizedInsightsOutput> {
  return generatePersonalizedInsightsFlow(input);
}

const generatePersonalizedInsightsPrompt = ai.definePrompt({
  name: 'generatePersonalizedInsightsPrompt',
  input: {schema: GeneratePersonalizedInsightsInputSchema},
  output: {schema: GeneratePersonalizedInsightsOutputSchema},
  prompt: `You are an AI assistant that provides personalized insights to users based on their digital habits.

  Analyze the following information about the user's digital behavior and provide actionable insights to improve their digital well-being. Focus on identifying time-wasting patterns and suggesting ways to improve focus.

  Digital Footprint Analysis: {{{digitalFootprintAnalysis}}}
  Activity Categorization: {{{activityCategorization}}}
  Time Allocation Visualization: {{{timeAllocationVisualization}}}
  User Goals (if any): {{{userGoals}}}

  Provide insights in a concise and easy-to-understand manner.
  For example:
  "Based on your digital footprint, you spend a significant amount of time on social media during work hours. Consider setting specific time blocks for social media use to improve focus during work."
`,
});

const generatePersonalizedInsightsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedInsightsFlow',
    inputSchema: GeneratePersonalizedInsightsInputSchema,
    outputSchema: GeneratePersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await generatePersonalizedInsightsPrompt(input);
    return output!;
  }
);
