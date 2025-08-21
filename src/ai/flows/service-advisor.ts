// This file uses server-side code.
'use server';

/**
 * @fileOverview An AI agent that recommends IT services based on user needs.
 *
 * - recommendServices - A function that recommends relevant IT services based on user input.
 * - RecommendServicesInput - The input type for the recommendServices function.
 * - RecommendServicesOutput - The return type for the recommendServices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendServicesInputSchema = z.object({
  userNeeds: z.string().describe('A description of the user\u0027s IT needs.'),
});
export type RecommendServicesInput = z.infer<typeof RecommendServicesInputSchema>;

const RecommendServicesOutputSchema = z.object({
  recommendedServices: z
    .array(z.string())
    .describe('An array of the most relevant services for the user\u0027s IT needs.'),
  reasoning: z.string().describe('The reasoning behind the service recommendations.'),
});
export type RecommendServicesOutput = z.infer<typeof RecommendServicesOutputSchema>;

export async function recommendServices(input: RecommendServicesInput): Promise<RecommendServicesOutput> {
  return recommendServicesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendServicesPrompt',
  input: {schema: RecommendServicesInputSchema},
  output: {schema: RecommendServicesOutputSchema},
  prompt: `You are an AI-powered service advisor for an IT services company. Based on the user's description of their IT needs, recommend the most relevant services offered by the company.

The company offers the following services:
- Cloud Migration Services
- DevOps & Automation
- Security & Compliance
- Network & Infrastructure
- Endpoint Management
- Cost Optimization

User Needs: {{{userNeeds}}}

Based on the user needs recommend a subset of the above services.

Include a reasoning for why you recommended each service in the reasoning field.`,
});

const recommendServicesFlow = ai.defineFlow(
  {
    name: 'recommendServicesFlow',
    inputSchema: RecommendServicesInputSchema,
    outputSchema: RecommendServicesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
