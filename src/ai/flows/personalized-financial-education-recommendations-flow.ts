'use server';
/**
 * @fileOverview A Genkit flow for generating personalized financial education recommendations.
 *
 * - personalizedFinancialEducationRecommendations - A function that handles the generation of personalized financial education recommendations.
 * - PersonalizedFinancialEducationRecommendationsInput - The input type for the personalizedFinancialEducationRecommendations function.
 * - PersonalizedFinancialEducationRecommendationsOutput - The return type for the personalizedFinancialEducationRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedFinancialEducationRecommendationsInputSchema = z.object({
  interests: z
    .array(z.string())
    .describe('A list of the user\u0027s financial interests (e.g., investing, budgeting, retirement).'),
  financialGoals: z
    .array(z.string())
    .describe('A list of the user\u0027s financial goals (e.g., saving for a house, early retirement, debt reduction).'),
});
export type PersonalizedFinancialEducationRecommendationsInput = z.infer<
  typeof PersonalizedFinancialEducationRecommendationsInputSchema
>;

const PersonalizedFinancialEducationRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended article or insight.'),
      description: z.string().describe('A brief description of the content.'),
      url: z.string().url().describe('The URL where the content can be accessed.'),
      category: z.string().describe('The category of the recommendation (e.g., Investing, Budgeting, Retirement).'),
    })
  ),
  summary: z.string().describe('A brief summary of the personalized recommendations provided.'),
});
export type PersonalizedFinancialEducationRecommendationsOutput = z.infer<
  typeof PersonalizedFinancialEducationRecommendationsOutputSchema
>;

export async function personalizedFinancialEducationRecommendations(
  input: PersonalizedFinancialEducationRecommendationsInput
): Promise<PersonalizedFinancialEducationRecommendationsOutput> {
  return personalizedFinancialEducationRecommendationsFlow(input);
}

const personalizedFinancialEducationRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedFinancialEducationRecommendationsPrompt',
  input: { schema: PersonalizedFinancialEducationRecommendationsInputSchema },
  output: { schema: PersonalizedFinancialEducationRecommendationsOutputSchema },
  prompt: `You are an expert financial educator. Based on the user's interests and financial goals,
provide personalized recommendations for educational articles and insights.

User Interests: {{{interests}}}
User Financial Goals: {{{financialGoals}}}

Provide at least 3-5 distinct recommendations, each with a title, a short description,
a realistic example URL (it doesn't have to be a real working URL, but should look like one),
and a category. Also provide a brief overall summary of the recommendations.`,
});

const personalizedFinancialEducationRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFinancialEducationRecommendationsFlow',
    inputSchema: PersonalizedFinancialEducationRecommendationsInputSchema,
    outputSchema: PersonalizedFinancialEducationRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedFinancialEducationRecommendationsPrompt(input);
    return output!;
  }
);
