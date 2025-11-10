
'use client';

import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import { ChangeTimeline } from '@/components/change-timeline';
import type { Stream, Task, DailyMetrics } from '@/lib/types';
import { streams as streamsData, priorityTasks as priorityTasksData, dailyMetrics as metricsData } from '@/lib/data';

export default function Dashboard() {
  // All Firebase-related hooks and logic have been temporarily removed.
  // The page now uses hardcoded data from '@lib/data'.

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
