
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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true); // Renamed for clarity

  useEffect(() => {
    const auth = getAuth();
    setIsAuthLoading(true); // Start loading

    signInAnonymously(auth)
      .then(() => {
        setIsAuthenticated(true);
        // Log changes only after successful authentication
        logChange("Initialized project with dashboard layout", "feature");
        logChange("Added floating stream cards with hover animations", "feature");
        logChange("Implemented animated metrics for analytics", "feature");
        logChange("Enabled Firebase authentication and created sign-in page", "feature");
        logChange("Added navigation between dashboard and stream pages", "feature");
        logChange("Connected dashboard to live Firestore database", "update");
        logChange("Implemented localStorage-based change logging", "feature");
        logChange("Seeded database with initial sample data", "update");
      })
      .catch(error => {
        console.error("Anonymous sign-in failed:", error);
      })
      .finally(() => {
        setIsAuthLoading(false); // Stop loading regardless of success/failure
      });
  }, []);

  const streamsQuery = useMemoFirebase(() =>
    isAuthenticated
      ? query(collection(firestore, 'users', ANONYMOUS_USER_ID, 'streams'))
      : null,
    [firestore, isAuthenticated]
  );

  const tasksQuery = useMemoFirebase(() =>
    isAuthenticated
      ? query(
          collectionGroup(firestore, 'tasks'),
          where('priority', '==', 'High'),
          where('userId', '==', ANONYMOUS_USER_ID)
        )
      : null,
    [firestore, isAuthenticated]
  );

  const metricsDocRef = useMemoFirebase(() =>
    isAuthenticated
      ? doc(firestore, 'users', ANONYMOUS_USER_ID, 'dailyMetrics', new Date().toISOString().split('T')[0])
      : null,
    [firestore, isAuthenticated]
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

  const areAppComponentsLoading = streamsLoading || metricsLoading || tasksLoading;

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Initializing Zurvan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="mb-16">
          <FloatingStreamCards streams={streamsWithTopics} isLoading={areAppComponentsLoading} />
        </section>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
                <TodayFocus tasks={priorityTasks} isLoading={areAppComponentsLoading} />
            </div>
            <div>
                <ChangeTimeline />
            </div>
        </div>

        <section>
          <AnimatedMetrics metrics={metricsData} isLoading={areAppComponentsLoading} />
        </section>
      </main>
    </div>
  );
}
