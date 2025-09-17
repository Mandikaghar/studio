'use server';

import { generateEndOfDayReport } from '@/ai/flows/generate-end-of-day-report';

export async function handleGenerateReport(salesData: string) {
  try {
    const result = await generateEndOfDayReport({ salesData });
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate report.' };
  }
}
