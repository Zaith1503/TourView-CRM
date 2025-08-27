
'use server';
/**
 * @fileOverview An AI agent for generating business insights from tour and booking data.
 *
 * - businessInsightsFlow - A function that analyzes business data to provide strategic insights.
 * - BusinessInsightsInput - The input type for the businessInsightsFlow function.
 * - BusinessInsightsOutput - The return type for the businessInsightsFlow function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { tours, bookings } from '@/lib/data';

const BusinessInsightsInputSchema = z.object({
    tours: z.string().describe("A JSON string of all available tours."),
    bookings: z.string().describe("A JSON string of all recent bookings."),
});
export type BusinessInsightsInput = z.infer<typeof BusinessInsightsInputSchema>;

const BusinessInsightsOutputSchema = z.object({
    insight: z.string().describe("A single, actionable business insight based on the provided data. Should be concise and impactful."),
});
export type BusinessInsightsOutput = z.infer<typeof BusinessInsightsOutputSchema>;

export async function getBusinessInsight(input: BusinessInsightsInput): Promise<BusinessInsightsOutput> {
    return businessInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'businessInsightsPrompt',
  input: { schema: BusinessInsightsInputSchema },
  output: { schema: BusinessInsightsOutputSchema },
  prompt: `You are a world-class business analyst for a tour operator. Your task is to analyze the following data and provide a single, actionable insight.

The insight should be formatted as a string with Markdown for emphasis. Use **bold** for key concepts or metrics. For example: "**Trend Alert:** 'Coastal Kayaking' revenue is up 25% month-over-month. Consider increasing capacity or adding more time slots."

Here is the data:

Tours Data (JSON):
{{{tours}}}

Bookings Data (JSON):
{{{bookings}}}

Analyze the relationship between tours and bookings. Identify trends, opportunities, or potential issues. Generate one compelling insight that would help the business owner make a strategic decision.`,
});

const businessInsightsFlow = ai.defineFlow(
  {
    name: 'businessInsightsFlow',
    inputSchema: BusinessInsightsInputSchema,
    outputSchema: BusinessInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
