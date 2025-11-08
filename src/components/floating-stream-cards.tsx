'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Stream, Topic } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useMemo } from 'react';

// Hardcoded anonymous user ID for single-user mode
const ANONYMOUS_USER_ID = 'anonymous_user';

interface FloatingStreamCardsProps {
  streams: Stream[] | null;
  isLoading: boolean;
}

interface StreamTopicsProps {
  stream: Stream;
}

// A sub-component to fetch and calculate metrics for a single stream
function StreamMetrics({ stream }: StreamTopicsProps) {
  const firestore = useFirestore();

  const topicsQuery = useMemoFirebase(() => 
    collection(firestore, 'users', ANONYMOUS_USER_ID, 'streams', stream.id, 'topics'),
    [firestore, stream.id]
  );
  
  const { data: topics, isLoading } = useCollection<Topic>(topicsQuery);

  const { progress, tasksCount } = useMemo(() => {
    if (!topics) return { progress: 0, tasksCount: 0 };
    
    const totalProgress = topics.reduce((acc, t) => acc + t.progress, 0);
    const progress = topics.length > 0 ? totalProgress / topics.length : 0;
    
    const tasksCount = topics.reduce((acc, t) => acc + (t.tasks?.length || 0), 0);

    return { progress, tasksCount };
  }, [topics]);
  
  const streamColor = stream.color || 'gray';
  const fromColor = getHexColor(streamColor);
  const toColorHex = getHexColor(streamColor === 'blue' ? 'cyan' : streamColor === 'red' ? 'orange' : streamColor === 'green' ? 'emerald' : 'pink');
  const gradient = `bg-gradient-to-br from-${streamColor}-500 to-${streamColor === 'blue' ? 'cyan' : streamColor === 'red' ? 'orange' : streamColor === 'green' ? 'emerald' : 'pink'}-500`;

  if (isLoading) {
    return <Skeleton className="h-80 w-full rounded-2xl" />;
  }

  return (
    <motion.div
      key={stream.id}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      <Link href={`/streams/${stream.id}`} legacyBehavior>
        <a className="relative cursor-pointer block h-full">
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center text-white text-lg font-bold`}>
                  {stream.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{stream.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1">{stream.description}</p>
                </div>
              </div>
            </div>

            <div className="relative w-20 h-20 mx-auto mb-4">
              <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={`url(#gradient-${stream.id})`}
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 1.5 }}
                />
                <defs>
                  <linearGradient id={`gradient-${stream.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={fromColor} />
                    <stop offset="100%" stopColor={toColorHex} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-gray-900">{Math.round(progress)}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-sm">
              <div className={`p-2 rounded-lg bg-${streamColor}-50`}>
                <div className="font-semibold text-gray-900">{tasksCount}</div>
                <div className="text-gray-500">Tasks</div>
              </div>
              <div className={`p-2 rounded-lg bg-${streamColor}-50`}>
                <div className="font-semibold text-gray-900">{topics?.length || 0}</div>
                <div className="text-gray-500">Topics</div>
              </div>
            </div>

            <div className="mt-auto pt-4">
              <div className={`w-full text-center py-2 px-4 rounded-xl font-semibold text-white transition-all hover:shadow-lg ${gradient}`}>
                Explore →
              </div>
            </div>
          </div>
        </a>
      </Link>
    </motion.div>
  );
}

const getHexColor = (tailwindColor: string | undefined) => {
    if (!tailwindColor) return '#000000';
    const colorMap: { [key: string]: string } = {
      'blue': '#3b82f6',
      'cyan': '#06b6d4',
      'red': '#ef4444',
      'orange': '#f97316',
      'green': '#22c55e',
      'emerald': '#10b981',
      'purple': '#a855f7',
      'pink': '#ec4899',
    };
    return colorMap[tailwindColor] || '#000000';
};

export function FloatingStreamCards({ streams, isLoading }: FloatingStreamCardsProps) {
  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Your Learning Universe
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {isLoading && Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-80 w-full rounded-2xl" />
        ))}

        {!isLoading && streams && streams.map((stream) => (
            <StreamMetrics key={stream.id} stream={stream} />
        ))}
        
        {!isLoading && (!streams || streams.length === 0) && (
            <div className="md:col-span-2 lg:col-span-4 text-center text-gray-500 py-10">
                <p>No learning streams found. Your database might be empty.</p>
            </div>
        )}
      </div>
    </div>
  );
}
