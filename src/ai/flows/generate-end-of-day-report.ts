'use server';
/**
 * @fileOverview Generates an end-of-day sales report summary with insights and recommendations.
 *
 * - generateEndOfDayReport - A function that generates the end of day report.
 * - GenerateEndOfDayReportInput - The input type for the generateEndOfDayReport function.
 * - GenerateEndOfDayReportOutput - The return type for the generateEndOfDayReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEndOfDayReportInputSchema = z.object({
  salesData: z
    .string()
    .describe(
      'The sales data for the day, including sales by category, payment method, and total sales.'
    ),
});
export type GenerateEndOfDayReportInput = z.infer<
  typeof GenerateEndOfDayReportInputSchema
>;

const GenerateEndOfDayReportOutputSchema = z.object({
  summary: z.string().describe(
    "A plain-English summary of the day's sales data, highlighting successes, areas for improvement, and actionable recommendations."
  ),
});
export type GenerateEndOfDayReportOutput = z.infer<
  typeof GenerateEndOfDayReportOutputSchema
>;

export async function generateEndOfDayReport(
  input: GenerateEndOfDayReportInput
): Promise<GenerateEndOfDayReportOutput> {
  return generateEndOfDayReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEndOfDayReportPrompt',
  input: {schema: GenerateEndOfDayReportInputSchema},
  output: {schema: GenerateEndOfDayReportOutputSchema},
  prompt: `You are a business analyst specializing in restaurant sales data.
  Given the following sales data for the day, generate a concise, plain-English summary highlighting key successes,
  areas for improvement, and actionable recommendations.

  Sales Data:
  {{salesData}}
  `,
});

const generateEndOfDayReportFlow = ai.defineFlow(
  {
    name: 'generateEndOfDayReportFlow',
    inputSchema: GenerateEndOfDayReportInputSchema,
    outputSchema: GenerateEndOfDayReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
