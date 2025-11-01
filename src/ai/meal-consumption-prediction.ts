'use server';

/**
 * @fileOverview Predicts meal consumption and displays 'Meals Prepared,' 'Consumed,' and 'Wasted' counts.
 *
 * - predictMealConsumption - A function that handles the meal consumption prediction process.
 * - PredictMealConsumptionInput - The input type for the predictMealConsumption function.
 * - PredictMealConsumptionOutput - The return type for the predictMealConsumption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictMealConsumptionInputSchema = z.object({
  mealsPrepared: z.number().describe('The number of meals prepared today.'),
  historicalConsumptionData: z
    .string()
    .describe(
      'JSON string representing historical meal consumption data.  Should include date and number of meals consumed.'
    ),
  currentMenu: z.string().describe('The current menu for today.'),
});
export type PredictMealConsumptionInput = z.infer<
  typeof PredictMealConsumptionInputSchema
>;

const PredictMealConsumptionOutputSchema = z.object({
  mealsConsumedPrediction: z
    .number()
    .describe('The predicted number of meals to be consumed today.'),
  mealsWastedPrediction: z
    .number()
    .describe('The predicted number of meals to be wasted today.'),
});
export type PredictMealConsumptionOutput = z.infer<
  typeof PredictMealConsumptionOutputSchema
>;

export async function predictMealConsumption(
  input: PredictMealConsumptionInput
): Promise<PredictMealConsumptionOutput> {
  return predictMealConsumptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMealConsumptionPrompt',
  input: {schema: PredictMealConsumptionInputSchema},
  output: {schema: PredictMealConsumptionOutputSchema},
  prompt: `You are an AI assistant that predicts meal consumption in a student mess hall to optimize food preparation and minimize wastage.

  Given the following information, predict how many meals will be consumed and how many will be wasted today:

  Meals Prepared: {{{mealsPrepared}}}
  Historical Consumption Data: {{{historicalConsumptionData}}}
  Current Menu: {{{currentMenu}}}

  Consider factors like menu popularity based on historical data, day of the week, and any special events that might affect consumption.

  Return your prediction in the following JSON format:
  {
    "mealsConsumedPrediction": <predicted number of meals consumed>,
    "mealsWastedPrediction": <predicted number of meals wasted>
  }`,
});

const predictMealConsumptionFlow = ai.defineFlow(
  {
    name: 'predictMealConsumptionFlow',
    inputSchema: PredictMealConsumptionInputSchema,
    outputSchema: PredictMealConsumptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
