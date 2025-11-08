import type { Stream, Task, DailyMetrics } from './types';

// This file is now mostly for types, as data will be fetched from Firestore.

export const tasks: Task[] = [
  {
    id: 'task-1',
    name: 'Complete SIEM Fundamentals',
    type: 'Video',
    status: 'In Progress',
    priority: 'High',
    dueDate: '2024-07-29T00:00:00.000Z'
  },
  {
    id: 'task-2',
    name: 'Read Chapter 3: Threat Intelligence',
    type: 'Reading',
    status: 'To Do',
    priority: 'High',
    dueDate: '2024-07-29T00:00:00.000Z'
  },
  {
    id: 'task-3',
    name: 'Practice with QRadar',
    type: 'Practice',
    status: 'To Do',
    priority: 'High',
    dueDate: '2024-07-30T00:00:00.000Z'
  }
];

export const streams: Stream[] = [
  {
    id: 'ibm-bootcamp',
    name: 'IBM Bootcamp',
    description: 'Cybersecurity & SIEM',
    color: 'blue',
    topics: [
      {
        id: 'topic-1',
        name: 'SIEM Fundamentals',
        progress: 75,
        lastActivity: '2024-07-28T10:00:00.000Z',
        notes: 'Focusing on QRadar and threat intelligence.',
        tasks: [
          {
            id: 'task-1-1',
            name: 'Watch SIEM Intro Videos',
            type: 'Video',
            status: 'Done',
            priority: 'High',
            dueDate: '2024-07-25T00:00:00.000Z'
          },
          {
            id: 'task-1-2',
            name: 'Complete SIEM Fundamentals Lab',
            type: 'Practice',
            status: 'In Progress',
            priority: 'High',
            dueDate: '2024-07-29T00:00:00.000Z',
            estimatedTime: 120
          }
        ]
      },
       {
        id: 'topic-2',
        name: 'Advanced Threat Detection',
        progress: 40,
        lastActivity: '2024-07-27T14:00:00.000Z',
        notes: 'Correlating events and identifying anomalies.',
        tasks: []
      }
    ]
  },
  {
    id: 'red-hat-academy',
    name: 'Red Hat Academy',
    description: 'Linux & SysAdmin',
    color: 'red',
    topics: [
      {
        id: 'topic-3',
        name: 'RHCSA Prep',
        progress: 85,
        lastActivity: '2024-07-28T12:00:00.000Z',
        notes: 'Practicing for the certification exam.',
        tasks: [
           {
            id: 'task-3-1',
            name: 'Review Chapter 5',
            type: 'Reading',
            status: 'To Do',
            priority: 'Medium',
            dueDate: '2024-07-30T00:00:00.000Z',
            estimatedTime: 45
          }
        ]
      }
    ]
  },
  {
    id: 'skillsoft-percipio',
    name: 'Skillsoft Percipio',
    description: 'Management & Leadership',
    color: 'green',
    topics: [
      {
        id: 'topic-4',
        name: 'Effective Communication',
        progress: 95,
        lastActivity: '2024-07-26T09:00:00.000Z',
        notes: 'Finished the main course, reviewing key concepts.',
        tasks: []
      }
    ]
  },
  {
    id: 'cs-degree',
    name: 'Computer Science',
    description: 'Bachelors Degree',
    color: 'purple',
    topics: [
      {
        id: 'topic-5',
        name: 'Data Structures & Algorithms',
        progress: 60,
        lastActivity: '2024-07-28T16:00:00.000Z',
        notes: 'Working on tree traversal algorithms.',
        tasks: [
          {
            id: 'task-5-1',
            name: 'Implement Binary Search Tree',
            type: 'Practice',
            status: 'To Do',
            priority: 'High',
            dueDate: '2024-08-01T00:00:00.000Z',
            estimatedTime: 180
          }
        ]
      }
    ]
  }
];

export const dailyMetrics: DailyMetrics = {
  totalFocusTime: 120, // in minutes
  tasksCompleted: 1,
  streamsTouched: 3,
  streak: 5,
};

export const priorityTasks: Task[] = [
  {
    id: 'task-1-2',
    name: 'Complete SIEM Fundamentals Lab',
    type: 'Practice',
    status: 'In Progress',
    priority: 'High',
    dueDate: '2024-07-29T00:00:00.000Z',
    estimatedTime: 120
  },
  {
    id: 'task-5-1',
    name: 'Implement Binary Search Tree',
    type: 'Practice',
    status: 'To Do',
    priority: 'High',
    dueDate: '2024-08-01T00:00:00.000Z',
    estimatedTime: 180
  },
  {
    id: 'task-3-1',
    name: 'Review Chapter 5',
    type: 'Reading',
    status: 'To Do',
    priority: 'Medium',
    dueDate: '2024-07-30T00:00:00.000Z',
    estimatedTime: 45
  }
];
