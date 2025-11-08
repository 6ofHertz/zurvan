export type Task = {
  id: string;
  name: string;
  type: 'Reading' | 'Video' | 'Practice';
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  proofUrl?: string;
  estimatedTime?: number; // in minutes
  // Auto-calculated temporal fields
  dayOfWeek?: string;
  month?: string;
  timeOfDay?: string;
  userId?: string; // For collectionGroup queries
};

export type Topic = {
  id: string;
  name: string;
  progress: number;
  lastActivity: string;
  certificationLink?: string;
  notes: string;
  tasks: Task[];
};

export type Stream = {
  id: string;
  name:string;
  color: string;
  description: string;
  topics: Topic[];
};

export type EnrichedStream = Stream & {
  progress: number;
  pendingTasks: number;
  activeTopics: number;
  nextDue: string | null;
};

export type DailyMetrics = {
  totalFocusTime: number; // in minutes
  tasksCompleted: number;
  streamsTouched: number;
  streak: number;
};
