'use client';

import { useMemo, useState, useEffect } from 'react';
import { useDoc, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { Header } from '@/components/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { Stream, Topic } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Hardcoded anonymous user ID for single-user mode
const ANONYMOUS_USER_ID = 'anonymous_user';

const LoadingSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-48 mb-6" />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-6 w-1/2 mb-8" />
              <div className="space-y-4">
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-24 w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
    </div>
);


export default function StreamDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    // Use non-blocking anonymous sign-in
    signInAnonymously(auth)
      .then(() => {
        setIsAuthenticated(true);
      })
      .catch((error) => {
        console.error("Anonymous sign-in error:", error);
        // Handle auth error if needed, for now, we just won't be authenticated
      });
  }, []);

  const streamDocRef = useMemoFirebase(() =>
    isAuthenticated
      ? doc(firestore, 'users', ANONYMOUS_USER_ID, 'streams', params.id)
      : null,
    [firestore, params.id, isAuthenticated]
  );

  const topicsQueryRef = useMemoFirebase(() =>
    isAuthenticated
      ? collection(firestore, 'users', ANONYMOUS_USER_ID, 'streams', params.id, 'topics')
      : null,
    [firestore, params.id, isAuthenticated]
  );

  const { data: stream, isLoading: isStreamLoading } = useDoc<Stream>(streamDocRef);
  const { data: topics, isLoading: areTopicsLoading } = useCollection<Topic>(topicsQueryRef);

  const isLoading = !isAuthenticated || isStreamLoading || areTopicsLoading;

  const progress = useMemo(() => {
    if (!topics || topics.length === 0) return 0;
    return topics.reduce((acc, t) => acc + t.progress, 0) / topics.length;
  }, [topics]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!stream) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold">Stream not found</h2>
          <p className="text-gray-600 mt-2">The requested stream does not exist or could not be loaded.</p>
          <Button asChild variant="link" className="mt-4">
            <Link href="/">← Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }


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
          <Card className="rounded-2xl shadow-lg overflow-hidden">
            <CardHeader className="bg-white p-8">
              <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
                {stream.name}
              </CardTitle>
              <p className="text-gray-600">
                {stream.description}
              </p>
              <div className="flex items-center gap-4 mt-4">
                <Progress value={progress} className="w-full h-3" />
                <span className="font-semibold text-gray-700">{Math.round(progress)}%</span>
              </div>
            </CardHeader>
            <CardContent className="p-8 bg-gray-50/70">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Topics</h2>
              <div className="space-y-4">
                {topics && topics.length > 0 ? topics.map(topic => (
                  <div key={topic.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-lg text-gray-800">{topic.name}</h3>
                      <span className="text-sm font-medium text-gray-600">{topic.progress}% complete</span>
                    </div>
                     <Progress value={topic.progress} className="mt-3 h-2" />
                    <p className="text-sm text-gray-500 mt-3 line-clamp-2">{topic.notes}</p>
                  </div>
                )) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                    <p className="text-gray-500">No topics found for this stream yet.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
