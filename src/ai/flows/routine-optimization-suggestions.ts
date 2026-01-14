'use server';

/**
 * @fileOverview AI-powered routine optimization suggestions for the 3-3-3 baby sleep routine.
 *
 * - routineOptimizationSuggestions - A function that analyzes sleep patterns and suggests routine optimizations.
 * - RoutineOptimizationInput - The input type for the routineOptimizationSuggestions function.
 * - RoutineOptimizationOutput - The return type for the routineOptimizationSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoutineOptimizationInputSchema = z.object({
  babyAgeMonths: z.number().describe('The age of the baby in months.'),
  feedingTimes: z.string().describe('Typical feeding times of the baby.'),
  currentSleepPatterns: z
    .string()
    .describe(
      'Description of the baby\'s current sleep patterns, including wake times and duration of sleep.'
    ),
  establishedRoutine: z
    .string()
    .describe('The currently established 3-3-3 routine.'),
  historicalSleepData: z
    .string()
    .describe(
      'Historical data of the baby\'s sleep, including timestamps and durations of sleep periods.'
    ),
});
export type RoutineOptimizationInput = z.infer<typeof RoutineOptimizationInputSchema>;

const RoutineOptimizationOutputSchema = z.object({
  suggestedOptimizations: z
    .string()
    .describe(
      'AI-generated suggestions for optimizing the 3-3-3 routine based on the provided data.'
    ),
  rationale: z
    .string()
    .describe(
      'The AI rationale behind the suggested optimizations, explaining why they are recommended.'
    ),
});
export type RoutineOptimizationOutput = z.infer<typeof RoutineOptimizationOutputSchema>;

export async function routineOptimizationSuggestions(
  input: RoutineOptimizationInput
): Promise<RoutineOptimizationOutput> {
  return routineOptimizationSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routineOptimizationPrompt',
  input: {schema: RoutineOptimizationInputSchema},
  output: {schema: RoutineOptimizationOutputSchema},
  prompt: `You are an expert in optimizing baby sleep routines, specifically the 3-3-3 method.

  Based on the information provided, analyze the baby's sleep patterns and suggest optimizations to the routine.
  Explain the rationale behind each suggestion.

  Baby's Age: {{babyAgeMonths}} months
  Feeding Times: {{feedingTimes}}
  Current Sleep Patterns: {{currentSleepPatterns}}
  Established Routine: {{establishedRoutine}}
  Historical Sleep Data: {{historicalSleepData}}

  Provide concise and actionable suggestions, focusing on adjustments to feeding times, wake windows, and bedtime routines.
  Consider common sleep challenges and offer solutions tailored to the baby's specific situation.

  Output the suggestions and rationale in a clear and easy-to-understand format.
  Follow the output schema and descriptions precisely when creating your response.
`,
});

const routineOptimizationSuggestionsFlow = ai.defineFlow(
  {
    name: 'routineOptimizationSuggestionsFlow',
    inputSchema: RoutineOptimizationInputSchema,
    outputSchema: RoutineOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
