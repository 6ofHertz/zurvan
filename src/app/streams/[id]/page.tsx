'use client';

import { useMemo } from 'react';
import { useDoc, useUser, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Header } from '@/components/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { Stream } from '@/lib/types';

export default function StreamDetailPage({ params }: { params: { id: string } }) {
  const { user } = useUser();
  const firestore = useFirestore();

  const streamDocRef = useMemoFirebase(() =>
    user ? doc(firestore, 'users', user.uid, 'streams', params.id) : null,
    [user, firestore, params.id]
  );

  const { data: stream, isLoading } = useDoc<Stream>(streamDocRef);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-48 mb-6" />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-6 w-1/2 mb-8" />
              <Skeleton className="h-40 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!stream) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold">Stream not found</h2>
          <p className="text-gray-600 mt-2">It might still be loading or you may not have access.</p>
          <Button asChild variant="link" className="mt-4">
            <Link href="/">← Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const progress = stream.topics.reduce((acc, t) => acc + t.progress, 0) / (stream.topics.length || 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="outline" className="mb-6 bg-white/50">
            <Link href="/">
              ← Back to Dashboard
            </Link>
        </Button>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {stream.name}
            </h1>
            <p className="text-gray-600 mb-8">
              {stream.description} - {Math.round(progress)}% Complete
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
              <p className="text-gray-500">Stream detail content coming soon...</p>
              <p className="text-sm text-gray-400 mt-2">
                Topics, tasks, and progress analytics will appear here
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
