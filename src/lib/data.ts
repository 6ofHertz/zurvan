import type { Stream, Task, DailyMetrics } from './types';

// This file is now mostly for types, as data will be fetched from Firestore.

export const tasks: Task[] = [];

export const streams: Stream[] = [];

export const dailyMetrics: DailyMetrics = {
  totalFocusTime: 0,
  tasksCompleted: 0,
  streamsTouched: 0,
  streak: 0,
};

export const priorityTasks: Task[] = [];
