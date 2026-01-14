'use server';
/**
 * @fileOverview Predicts potential night-time disruptions based on routine and historical data.
 *
 * - predictNightTimeDisruptions - A function that handles the prediction of night-time disruptions.
 * - PredictNightTimeDisruptionsInput - The input type for the predictNightTimeDisruptions function.
 * - PredictNightTimeDisruptionsOutput - The return type for the predictNightTimeDisruptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictNightTimeDisruptionsInputSchema = z.object({
  routineDetails: z
    .string()
    .describe(
      'Details of the baby sleep routine, including feeding times, sleep times, and wake windows.'
    ),
  historicalData: z
    .string()
    .describe(
      'Historical sleep data, including previous night-time disruptions and sleep patterns.'
    ),
});
export type PredictNightTimeDisruptionsInput = z.infer<
  typeof PredictNightTimeDisruptionsInputSchema
>;

const PredictNightTimeDisruptionsOutputSchema = z.object({
  potentialDisruptions: z
    .string()
    .describe(
      'A prediction of potential night-time disruptions, including the likely cause and time of occurrence.'
    ),
  recommendations: z
    .string()
    .describe(
      'Actionable tips to proactively address potential night-time disruptions and prevent sleep disturbances.'
    ),
});
export type PredictNightTimeDisruptionsOutput = z.infer<
  typeof PredictNightTimeDisruptionsOutputSchema
>;

export async function predictNightTimeDisruptions(
  input: PredictNightTimeDisruptionsInput
): Promise<PredictNightTimeDisruptionsOutput> {
  return predictNightTimeDisruptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictNightTimeDisruptionsPrompt',
  input: {schema: PredictNightTimeDisruptionsInputSchema},
  output: {schema: PredictNightTimeDisruptionsOutputSchema},
  prompt: `You are an AI sleep expert helping parents predict and prevent night-time disruptions for their babies.

  Analyze the provided baby sleep routine details and historical sleep data to predict potential night-time disruptions and offer actionable tips to address them.

  Routine Details: {{{routineDetails}}}
  Historical Data: {{{historicalData}}}

  Based on this information, predict potential night-time disruptions, including the likely cause and time of occurrence, and provide actionable tips to proactively address these disruptions.

  Format your response as follows:
  Potential Disruptions: [Predicted disruptions and their timing]
  Recommendations: [Actionable tips to address the disruptions]
  `,
});

const predictNightTimeDisruptionsFlow = ai.defineFlow(
  {
    name: 'predictNightTimeDisruptionsFlow',
    inputSchema: PredictNightTimeDisruptionsInputSchema,
    outputSchema: PredictNightTimeDisruptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
