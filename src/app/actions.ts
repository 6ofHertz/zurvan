'use server';

import { z } from 'zod';
import { getPersonalizedLearningInsights } from '@/ai/flows/personalized-learning-insights';
import { streams } from '@/lib/data';

const insightsSchema = z.object({
  learningGoals: z.string(),
  learningSchedule: z.string(),
});

// A simple way to serialize our structured data into a string for the AI prompt.
function formatProgressData(): string {
  let progressString = "Current Learning Progress:\n\n";

  streams.forEach(stream => {
    progressString += `Stream: ${stream.name}\n`;
    stream.topics.forEach(topic => {
      progressString += `- Topic: ${topic.name} (Progress: ${topic.progress}%)\n`;
      topic.tasks.forEach(task => {
        progressString += `  - Task: ${task.name} (Status: ${task.status}, Priority: ${task.priority})\n`;
      });
    });
    progressString += "\n";
  });

  return progressString;
}


export async function generateInsightsAction(input: { learningGoals: string; learningSchedule: string; }) {
  const parsedInput = insightsSchema.safeParse(input);

  if (!parsedInput.success) {
    return { error: 'Invalid input.' };
  }

  const progressData = formatProgressData();

  try {
    const result = await getPersonalizedLearningInsights({
      ...parsedInput.data,
      progressData: progressData,
    });
    return { insights: result.insights };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate insights. Please try again later.' };
  }
}
