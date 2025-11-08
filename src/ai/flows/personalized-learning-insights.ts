'use server';

/**
 * @fileOverview A personalized learning insights AI agent.
 * 
 * - getPersonalizedLearningInsights - A function that generates personalized insights for learning.
 * - PersonalizedLearningInsightsInput - The input type for the getPersonalizedLearningInsights function.
 * - PersonalizedLearningInsightsOutput - The return type for the getPersonalizedLearningInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningInsightsInputSchema = z.object({
  learningSchedule: z
    .string()
    .describe('The user learning schedule and activities.'),
  learningGoals: z.string().describe('The user learning goals.'),
  progressData: z.string().describe('The user learning progress data.'),
});
export type PersonalizedLearningInsightsInput = z.infer<
  typeof PersonalizedLearningInsightsInputSchema
>;

const PersonalizedLearningInsightsOutputSchema = z.object({
  insights: z
    .string()
    .describe(
      'Personalized insights and suggestions on the learning schedule and activities.'
    ),
});
export type PersonalizedLearningInsightsOutput = z.infer<
  typeof PersonalizedLearningInsightsOutputSchema
>;

export async function getPersonalizedLearningInsights(
  input: PersonalizedLearningInsightsInput
): Promise<PersonalizedLearningInsightsOutput> {
  return personalizedLearningInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningInsightsPrompt',
  input: {schema: PersonalizedLearningInsightsInputSchema},
  output: {schema: PersonalizedLearningInsightsOutputSchema},
  prompt: `You are an AI assistant that provides personalized insights and suggestions on a user\'s learning schedule and activities.

  Learning Goals: {{{learningGoals}}}
  Learning Schedule and Activities: {{{learningSchedule}}}
  Learning Progress Data: {{{progressData}}}

  Based on the provided information, generate personalized insights and suggestions to help the user optimize their learning outcomes and maintain momentum.
  Focus on identifying patterns, suggesting improvements to the schedule, and highlighting opportunities for better learning strategies.
  Provide specific, actionable recommendations.
  `,
});

const personalizedLearningInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningInsightsFlow',
    inputSchema: PersonalizedLearningInsightsInputSchema,
    outputSchema: PersonalizedLearningInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
