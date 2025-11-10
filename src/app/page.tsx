
'use client';

import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import { ChangeTimeline } from '@/components/change-timeline';
import { streams, priorityTasks, dailyMetrics } from '@/lib/data';

export default function Dashboard() {
  const isLoading = false; // Using mock data, so not loading

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="mb-16">
          {/* Using mock data directly */}
          <FloatingStreamCards streams={streams} isLoading={isLoading} />
        </section>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
                {/* Using mock data directly */}
                <TodayFocus tasks={priorityTasks} isLoading={isLoading} />
            </div>
            <div>
                <ChangeTimeline />
            </div>
        </div>

        <section>
          {/* Using mock data directly */}
          <AnimatedMetrics metrics={dailyMetrics} isLoading={isLoading} />
        </section>
      </main>
    </div>
  );
}
