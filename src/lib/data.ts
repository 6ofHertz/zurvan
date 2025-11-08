import type { Stream, Task, DailyMetrics } from './types';

export const tasks: Task[] = [
  {
    id: 'task-1',
    name: 'Understand Component Lifecycle',
    type: 'Reading',
    status: 'Done',
    priority: 'High',
    dueDate: '2024-07-20T00:00:00.000Z',
    proofUrl: '/path/to/screenshot1.png',
  },
  {
    id: 'task-2',
    name: 'Build a Todo App with Hooks',
    type: 'Practice',
    status: 'In Progress',
    priority: 'High',
    dueDate: '2024-07-22T00:00:00.000Z',
  },
  {
    id: 'task-3',
    name: 'State Management with Context API',
    type: 'Video',
    status: 'To Do',
    priority: 'Medium',
    dueDate: '2024-07-25T00:00:00.000Z',
  },
  {
    id: 'task-4',
    name: 'Async/Await and Promises',
    type: 'Reading',
    status: 'Done',
    priority: 'High',
    dueDate: '2024-07-18T00:00:00.000Z',
  },
  {
    id: 'task-5',
    name: 'Deploying a Node app to Vercel',
    type: 'Practice',
    status: 'To Do',
    priority: 'Low',
    dueDate: '2024-08-01T00:00:00.000Z',
  },
  {
    id: 'task-6',
    name: 'Intro to Express Framework',
    type: 'Video',
    status: 'In Progress',
    priority: 'Medium',
    dueDate: '2024-07-28T00:00:00.000Z',
  },
];

export const streams: Stream[] = [
  {
    id: 'stream-1',
    name: 'Frontend Mastery',
    color: '#3498db', // A nice blue
    description: 'Deep dive into modern frontend technologies and frameworks.',
    topics: [
      {
        id: 'topic-1',
        name: 'Advanced React',
        progress: 75,
        lastActivity: '2024-07-20T00:00:00.000Z',
        certificationLink: 'https://react.dev/',
        notes: 'Focusing on hooks, context, and performance optimization. It is a bit challenging but rewarding.',
        tasks: [tasks[0], tasks[1], tasks[2]],
      },
      {
        id: 'topic-2',
        name: 'Next.js Fundamentals',
        progress: 40,
        lastActivity: '2024-07-19T00:00:00.000Z',
        notes: 'Exploring server-side rendering, routing, and API routes.',
        tasks: [],
      },
    ],
  },
  {
    id: 'stream-2',
    name: 'Backend Development',
    color: '#2ecc71', // A calm green
    description: 'Building robust and scalable server-side applications.',
    topics: [
      {
        id: 'topic-3',
        name: 'Node.js & Express',
        progress: 60,
        lastActivity: '2024-07-18T00:00:00.000Z',
        certificationLink: 'https://nodejs.org/',
        notes: 'Learning the basics of creating a server and handling requests.',
        tasks: [tasks[3], tasks[4], tasks[5]],
      },
    ],
  },
  {
    id: 'stream-3',
    name: 'UI/UX Design Principles',
    color: '#f1c40f', // A warm yellow, slightly different from gold
    description: 'Understanding the principles of good design and user experience.',
    topics: [],
  },
];

export const dailyMetrics: DailyMetrics = {
  totalFocusTime: 125, // minutes
  tasksCompleted: 2,
  streamsTouched: 2,
  streak: 14, // days
};

export const priorityTasks: Task[] = [tasks[1], tasks[2], tasks[4]];
