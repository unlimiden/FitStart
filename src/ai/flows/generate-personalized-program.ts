// src/ai/flows/generate-personalized-program.ts
'use server';

/**
 * @fileOverview Generates a personalized fitness program based on user preferences and fitness level.
 *
 * - generatePersonalizedProgram - A function that generates a personalized fitness program.
 * - PersonalizedProgramInput - The input type for the generatePersonalizedProgram function.
 * - PersonalizedProgramOutput - The return type for the generatePersonalizedProgram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedProgramInputSchema = z.object({
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The user fitness level.'),
  preferences: z
    .string()
    .describe('The user fitness preferences, comma separated values.'),
  goal: z
    .string()
    .describe('The fitness goal of the user, such as weight loss or muscle gain.'),
});
export type PersonalizedProgramInput = z.infer<
  typeof PersonalizedProgramInputSchema
>;

const PersonalizedProgramOutputSchema = z.object({
  programSchedule: z
    .string()
    .describe(
      'A personalized fitness program schedule based on the user input.'
    ),
});
export type PersonalizedProgramOutput = z.infer<
  typeof PersonalizedProgramOutputSchema
>;

export async function generatePersonalizedProgram(
  input: PersonalizedProgramInput
): Promise<PersonalizedProgramOutput> {
  return generatePersonalizedProgramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedProgramPrompt',
  input: {schema: PersonalizedProgramInputSchema},
  output: {schema: PersonalizedProgramOutputSchema},
  prompt: `You are a personal fitness program generator.

  Based on the user's fitness level, preferences, and goals, generate a personalized fitness program schedule.

  Fitness Level: {{{fitnessLevel}}}
  Preferences: {{{preferences}}}
  Goal: {{{goal}}}
  Schedule:
  `,
});

const generatePersonalizedProgramFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedProgramFlow',
    inputSchema: PersonalizedProgramInputSchema,
    outputSchema: PersonalizedProgramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
