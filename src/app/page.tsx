
'use client';

import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import { ChangeTimeline } from '@/components/change-timeline';
import type { Stream, Task, DailyMetrics } from '@/lib/types';

// TEMPORARY: Hardcoded data to bypass Firebase
const streamsData: Stream[] = [
  { id: 'ibm-bootcamp', name: 'IBM Bootcamp', description: 'Cybersecurity & SIEM', color: 'blue', topics: [] },
  { id: 'red-hat-academy', name: 'Red Hat Academy', description: 'Linux & SysAdmin', color: 'red', topics: [] },
  { id: 'skillsoft-percipio', name: 'Skillsoft Percipio', description: 'Cloud & Soft Skills', color: 'green', topics: [] },
  { id: 'cs-degree', name: 'Computer Science', description: 'Bachelors Degree', color: 'purple', topics: [] }
];

const priorityTasksData: Task[] = [
  { id: '1', name: 'Complete React Hooks Tutorial', type: 'Video', status: 'In Progress', priority: 'High', dueDate: new Date().toISOString(), estimatedTime: 45 },
  { id: '2', name: 'Red Hat Lab 4.2 - User Management', type: 'Practice', status: 'To Do', priority: 'High', dueDate: new Date().toISOString(), estimatedTime: 30 },
  { id: '3', name: 'Algorithms Assignment - Sorting', type: 'Practice', status: 'To Do', priority: 'Medium', dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), estimatedTime: 60 }
];

const metricsData: DailyMetrics = {
    totalFocusTime: 120,
    tasksCompleted: 1,
    streamsTouched: 3,
    streak: 5
};


export default function Dashboard() {
  // All Firebase-related hooks and logic have been temporarily removed.

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="mb-16">
          {/* isLoading is false because data is now hardcoded */}
          <FloatingStreamCards streams={streamsData} isLoading={false} />
        </section>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
                {/* isLoading is false because data is now hardcoded */}
                <TodayFocus tasks={priorityTasksData} isLoading={false} />
            </div>
            <div>
                <ChangeTimeline />
            </div>
        </div>

        <section>
          {/* isLoading is false because data is now hardcoded */}
          <AnimatedMetrics metrics={metricsData} isLoading={false} />
        </section>
      </main>
    </div>
  );
}
