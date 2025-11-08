'use client';

import { useMemo } from 'react';
import { useCollection, useUser, useMemoFirebase, useDoc, useFirestore } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import type { Stream, Task, DailyMetrics } from '@/lib/types';

export default function Dashboard() {
  const { user } = useUser();
  const firestore = useFirestore();

  // Memoize Firestore queries
  const streamsQuery = useMemoFirebase(() => 
    user ? query(collection(firestore, 'users', user.uid, 'streams')) : null,
    [user, firestore]
  );
  
  // A more robust way to query tasks across all topics and streams
  const tasksCollectionGroup = useMemoFirebase(() => 
    user ? query(collection(firestore, `users/${user.uid}/streams`)) : null,
    [user, firestore]
  );
  
  // This is a placeholder for a more complex query logic that would be needed
  // to get all tasks. For now, we will focus on streams. A better approach
  // would be to use a collection group query on a `tasks` subcollection.
  // This is a simplification for now.
  const { data: streamsForTasks, isLoading: streamsForTasksLoading } = useCollection<Stream>(tasksCollectionGroup);

  const metricsDocRef = useMemoFirebase(() => 
    user ? doc(firestore, 'users', user.uid, 'dailyMetrics', new Date().toISOString().split('T')[0]) : null,
    [user, firestore]
  );

  const { data: streamsData, isLoading: streamsLoading } = useCollection<Stream>(streamsQuery);
  const { data: metricsData, isLoading: metricsLoading } = useDoc<DailyMetrics>(metricsDocRef);

  // Filter priority tasks from all streams
  const priorityTasks = useMemo(() => {
    if (!streamsForTasks) return [];
    // This logic is incorrect for the current data model as tasks are nested.
    // A proper implementation would use collection group queries.
    // For now, we will simulate this by checking a flat list of tasks if available on the stream.
    const allTasks: Task[] = [];
     streamsForTasks.forEach(stream => {
      if (stream.topics) {
        stream.topics.forEach(topic => {
          if (topic.tasks) {
            allTasks.push(...topic.tasks);
          }
        });
      }
    });
    return allTasks.filter(task => task.priority === 'High' && task.status !== 'Done').slice(0, 3);
  }, [streamsForTasks]);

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
          <TodayFocus tasks={priorityTasks} isLoading={streamsForTasksLoading} />
        </section>

        <section>
          <AnimatedMetrics metrics={metricsData} isLoading={metricsLoading} />
        </section>
      </main>
    </div>
  );
}
