
'use server';
/**
 * @fileOverview An AI agent for generating notification content based on business events.
 *
 * - generateNotificationFlow - A function that creates compelling notification content.
 * - GenerateNotificationInput - The input type for the flow.
 * - GenerateNotificationOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const NotificationEventSchema = z.object({
  type: z.enum([
    'NEW_REVIEW',
    'HIGH_VALUE_BOOKING',
    'TOUR_ALMOST_FULL',
    'INVENTORY_LOW',
  ]),
  data: z.record(z.any()),
});
export type NotificationEvent = z.infer<typeof NotificationEventSchema>;

export const GenerateNotificationInputSchema = z.object({
  event: NotificationEventSchema,
});
export type GenerateNotificationInput = z.infer<typeof GenerateNotificationInputSchema>;

export const GenerateNotificationOutputSchema = z.object({
  title: z.string().describe('A short, catchy title for the notification.'),
  description: z.string().describe('A one-sentence summary of the event.'),
  icon: z.enum(['Star', 'DollarSign', 'Users', 'PackageWarning']).describe('The most relevant icon for the event.'),
});
export type GenerateNotificationOutput = z.infer<typeof GenerateNotificationOutputSchema>;


export async function generateNotification(input: GenerateNotificationInput): Promise<GenerateNotificationOutput> {
    return generateNotificationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateNotificationPrompt',
  input: { schema: GenerateNotificationInputSchema },
  output: { schema: GenerateNotificationOutputSchema },
  prompt: `You are a helpful assistant for a tour operator. Your task is to create a concise and actionable notification based on a business event.

Event Type: {{{event.type}}}
Event Data:
{{{json event.data}}}

Based on the event, generate a notification with a title, description, and a relevant icon.

- For 'NEW_REVIEW', the icon should be 'Star'.
- For 'HIGH_VALUE_BOOKING', the icon should be 'DollarSign'.
- For 'TOUR_ALMOST_FULL', the icon should be 'Users'.
- For 'INVENTORY_LOW', the icon should be 'PackageWarning'.

Example for NEW_REVIEW:
- title: "New 5-Star Review!"
- description: "Alice J. loved the 'Mountain Adventure' tour."
- icon: "Star"

Example for TOUR_ALMOST_FULL:
- title: "Selling Fast!"
- description: "'Coastal Kayaking' is now at 90% capacity for this week."
- icon: "Users"

Generate the notification content now.`,
});

const generateNotificationFlow = ai.defineFlow(
  {
    name: 'generateNotificationFlow',
    inputSchema: GenerateNotificationInputSchema,
    outputSchema: GenerateNotificationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
