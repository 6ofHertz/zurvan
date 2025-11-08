'use client';

import { useEffect, useMemo, useState } from 'react';
import { useCollection, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, collectionGroup } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import type { Stream, Task, DailyMetrics } from '@/lib/types';
import { logChange } from '@/lib/change-logger';
import { ChangeTimeline } from '@/components/change-timeline';

// Hardcoded anonymous user ID for single-user mode
const ANONYMOUS_USER_ID = 'anonymous_user';

export default function Dashboard() {
  const firestore = useFirestore();

  useEffect(() => {
    // Automatically sign in the user anonymously on component mount.
    // This is non-blocking and will allow Firestore rules to pass.
    const auth = getAuth();
    signInAnonymously(auth).catch(error => {
      console.error("Anonymous sign-in failed:", error);
    });

    logChange("Initialized project with dashboard layout", "feature");
    logChange("Added floating stream cards with hover animations", "feature");
    logChange("Implemented animated metrics for analytics", "feature");
    logChange("Enabled Firebase authentication and created sign-in page", "feature");
    logChange("Added navigation between dashboard and stream pages", "feature");
    logChange("Connected dashboard to live Firestore database", "update");
    logChange("Implemented localStorage-based change logging", "feature");
    logChange("Seeded database with initial sample data", "update");
  }, []);

  // Memoize Firestore queries using the anonymous user ID
  const streamsQuery = useMemoFirebase(() =>
    query(collection(firestore, 'users', ANONYMOUS_USER_ID, 'streams')),
    [firestore]
  );

  const tasksQuery = useMemoFirebase(() =>
    query(
      collectionGroup(firestore, 'tasks'),
      where('priority', '==', 'High'),
      where('userId', '==', ANONYMOUS_USER_ID)
    ),
    [firestore]
  );

  const metricsDocRef = useMemoFirebase(() =>
    doc(firestore, 'users', ANONYMOUS_USER_ID, 'dailyMetrics', new Date().toISOString().split('T')[0]),
    [firestore]
  );

  const { data: streamsData, isLoading: streamsLoading } = useCollection<Stream>(streamsQuery);
  const { data: metricsData, isLoading: metricsLoading } = useDoc<DailyMetrics>(metricsDocRef);
  const { data: priorityTasksData, isLoading: tasksLoading } = useCollection<Task>(tasksQuery);

  const streamsWithTopics = useMemo(() => {
    return streamsData;
  }, [streamsData]);
  
  const priorityTasks = useMemo(() => {
    if (!priorityTasksData) return [];
    return priorityTasksData
      .filter(task => task.status !== 'Done')
      .slice(0, 3);
  }, [priorityTasksData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="mb-16">
          <FloatingStreamCards streams={streamsWithTopics} isLoading={streamsLoading} />
        </section>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
                <TodayFocus tasks={priorityTasks} isLoading={tasksLoading} />
            </div>
            <div>
                <ChangeTimeline />
            </div>
        </div>

        <section>
          <AnimatedMetrics metrics={metricsData} isLoading={metricsLoading} />
        </section>
      </main>
    </div>
  );
}
