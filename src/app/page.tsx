'use client';

import { useMemo } from 'react';
import { useCollection, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, getFirestore } from 'firebase/firestore';
import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import type { Stream, Task, DailyMetrics } from '@/lib/types';

export default function Dashboard() {
  const { user } = useUser();
  const firestore = getFirestore();

  // Memoize Firestore queries
  const streamsQuery = useMemoFirebase(() => 
    user ? query(collection(firestore, 'users', user.uid, 'streams')) : null,
    [user, firestore]
  );
  
  const tasksQuery = useMemoFirebase(() => 
    user ? query(collection(firestore, 'users', user.uid, 'tasks'), where('status', '!=', 'Done')) : null,
    [user, firestore]
  );

  const metricsDocRef = useMemoFirebase(() => 
    user ? doc(firestore, 'users', user.uid, 'metrics', 'daily') : null,
    [user, firestore]
  );

  const { data: streamsData, isLoading: streamsLoading } = useCollection<Stream>(streamsQuery);
  const { data: tasksData, isLoading: tasksLoading } = useCollection<Task>(tasksQuery);
  const { data: metricsData, isLoading: metricsLoading } = useCollection<DailyMetrics>(metricsDocRef as any);

  // Filter priority tasks
  const priorityTasks = useMemo(() => {
    if (!tasksData) return [];
    return tasksData.filter(task => task.priority === 'High').slice(0, 3);
  }, [tasksData]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <main className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Welcome to Zurvan</h2>
          <p className="mt-4 text-gray-600">Please sign in to view your learning dashboard.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="mb-16">
          <FloatingStreamCards streams={streamsData} isLoading={streamsLoading} />
        </section>

        <section className="mb-16">
          <TodayFocus tasks={priorityTasks} isLoading={tasksLoading} />
        </section>

        <section>
          <AnimatedMetrics metrics={metricsData as any} isLoading={metricsLoading} />
        </section>
      </main>
    </div>
  );
}
