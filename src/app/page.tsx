'use client';

import { useMemo, useState } from 'react';
import { useCollection, useUser, useMemoFirebase, useFirestore, useDoc } from '@/firebase';
import { collection, query, where, doc, collectionGroup } from 'firebase/firestore';
import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';
import type { Stream, Task, DailyMetrics, Topic } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { seedInitialData } from './actions';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isSeeding, setIsSeeding] = useState(false);
  const { toast } = useToast();

  const handleSeedData = async () => {
    if (!user) return;
    setIsSeeding(true);
    const result = await seedInitialData(user.uid);
    if (result.success) {
      toast({ title: "Success", description: result.success });
    } else if (result.error) {
      toast({ variant: 'destructive', title: "Error", description: result.error });
    }
    setIsSeeding(false);
  }

  // Memoize Firestore queries
  const streamsQuery = useMemoFirebase(() => 
    user ? query(collection(firestore, 'users', user.uid, 'streams')) : null,
    [user, firestore]
  );
  
  const tasksQuery = useMemoFirebase(() => 
    user ? query(collectionGroup(firestore, 'tasks'), where('priority', '==', 'High')) : null,
    [user, firestore]
  );

  const metricsDocRef = useMemoFirebase(() => 
    user ? doc(firestore, 'users', user.uid, 'dailyMetrics', new Date().toISOString().split('T')[0]) : null,
    [user, firestore]
  );

  const { data: streamsData, isLoading: streamsLoading } = useCollection<Stream>(streamsQuery);
  const { data: metricsData, isLoading: metricsLoading } = useDoc<DailyMetrics>(metricsDocRef);
  const { data: priorityTasksData, isLoading: tasksLoading } = useCollection<Task>(tasksQuery);

  const streamsWithTopics = useMemo(() => {
    // This is a placeholder for a more complex aggregation logic that would
    // typically be done on the backend or with multiple queries.
    // For now, we will simulate this by fetching topics for each stream.
    // This is NOT efficient and should be optimized in a real app.
    return streamsData;
  }, [streamsData]);
  
  const priorityTasks = useMemo(() => {
    return priorityTasksData
      ?.filter(task => task.status !== 'Done')
      .slice(0, 3);
  }, [priorityTasksData]);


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
        
        {/* Temporary Data Seeding Button */}
        {streamsData && streamsData.length === 0 && !streamsLoading && (
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg mb-8 text-center">
            <p className="font-bold">Your database is empty!</p>
            <p className="mb-4">Click the button below to populate your dashboard with sample learning streams.</p>
            <Button onClick={handleSeedData} disabled={isSeeding}>
              {isSeeding ? 'Seeding Data...' : 'Seed Initial Data'}
            </Button>
          </div>
        )}

        <section className="mb-16">
          <FloatingStreamCards streams={streamsWithTopics} isLoading={streamsLoading} />
        </section>

        <section className="mb-16">
          <TodayFocus tasks={priorityTasks} isLoading={tasksLoading} />
        </section>

        <section>
          <AnimatedMetrics metrics={metricsData} isLoading={metricsLoading} />
        </section>
      </main>
    </div>
  );
}
