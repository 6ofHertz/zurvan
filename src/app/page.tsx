
'use client';

import { useState, useEffect } from 'react';
import { useFirestore } from '@/firebase/provider';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { collection, query, collectionGroup, where } from 'firebase/firestore';
import { useCollection, useMemoFirebase } from '@/firebase';

import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import { ChangeTimeline } from '@/components/change-timeline';
import type { Stream, Task, DailyMetrics } from '@/lib/types';

// Hardcoded anonymous user ID for single-user mode
const ANONYMOUS_USER_ID = 'anonymous_user';

export default function Dashboard() {
  const firestore = useFirestore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    signInAnonymously(auth)
      .then(() => {
        setIsAuthenticated(true);
      })
      .catch((error) => {
        console.error("Anonymous sign-in error:", error);
      })
      .finally(() => {
        setIsAuthLoading(false);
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

  const { data: streams, isLoading: areStreamsLoading } = useCollection<Stream>(streamsQuery);
  const { data: priorityTasks, isLoading: areTasksLoading } = useCollection<Task>(tasksQuery);

  const isLoading = isAuthLoading || areStreamsLoading || areTasksLoading;

  if (isAuthLoading) {
    return (
       <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Initializing Zurvan...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="mb-16">
          <FloatingStreamCards streams={streams} isLoading={isLoading} />
        </section>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
                <TodayFocus tasks={priorityTasks} isLoading={isLoading} />
            </div>
            <div>
                <ChangeTimeline />
            </div>
        </div>

        <section>
          {/* In the future, metrics will be fetched from Firestore */}
          <AnimatedMetrics metrics={null} isLoading={isLoading} />
        </section>
      </main>
    </div>
  );
}
