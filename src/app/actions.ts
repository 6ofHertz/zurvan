'use server';

import { z } from 'zod';
import { getPersonalizedLearningInsights } from '@/ai/flows/personalized-learning-insights';
import { streams as mockStreams, dailyMetrics } from '@/lib/data';
import { getFirestore, collection, doc, writeBatch } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase/server';

const insightsSchema = z.object({
  learningGoals: z.string(),
  learningSchedule: z.string(),
});

// A simple way to serialize our structured data into a string for the AI prompt.
function formatProgressData(): string {
  let progressString = "Current Learning Progress:\n\n";

  mockStreams.forEach(stream => {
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

export async function seedInitialData(userId: string) {
  if (!userId) {
    return { error: 'User not authenticated.' };
  }

  try {
    // We need a server-side instance of Firebase to perform batch writes.
    const { firestore } = initializeFirebase();
    const batch = writeBatch(firestore);

    // 1. Seed Streams and their nested Topics/Tasks
    const streamsCollectionRef = collection(firestore, 'users', userId, 'streams');
    mockStreams.forEach(stream => {
      const streamRef = doc(streamsCollectionRef, stream.id);
      const { topics, ...streamData } = stream;
      batch.set(streamRef, streamData);

      if (topics && topics.length > 0) {
        const topicsCollectionRef = collection(streamRef, 'topics');
        topics.forEach(topic => {
          const topicRef = doc(topicsCollectionRef, topic.id);
          const { tasks, ...topicData } = topic;
          batch.set(topicRef, topicData);

          if (tasks && tasks.length > 0) {
            const tasksCollectionRef = collection(topicRef, 'tasks');
            tasks.forEach(task => {
              const taskRef = doc(tasksCollectionRef, task.id);
              // Add the userId to each task for secure collectionGroup queries
              batch.set(taskRef, { ...task, userId });
            });
          }
        });
      }
    });

    // 2. Seed Initial Daily Metrics
    const metricsDocRef = doc(firestore, 'users', userId, 'dailyMetrics', new Date().toISOString().split('T')[0]);
    batch.set(metricsDocRef, dailyMetrics);

    // Commit the batch
    await batch.commit();

    return { success: 'Initial data has been seeded successfully.' };

  } catch (error) {
    console.error("Error seeding data:", error);
    return { error: 'Failed to seed initial data.' };
  }
}
