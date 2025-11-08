'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Stream } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface FloatingStreamCardsProps {
  streams: Stream[] | null;
  isLoading: boolean;
}

export function FloatingStreamCards({ streams, isLoading }: FloatingStreamCardsProps) {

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
  
  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Your Learning Universe
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {isLoading && Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-80 w-full rounded-2xl" />
        ))}

        {!isLoading && streams && streams.map((stream, index) => {
          const streamColor = stream.color || 'gray';
          const fromColor = getHexColor(streamColor);
          const toColorHex = getHexColor(streamColor === 'blue' ? 'cyan' : streamColor === 'red' ? 'orange' : streamColor === 'green' ? 'emerald' : 'pink');
          const gradient = `bg-gradient-to-br from-${streamColor}-500 to-${streamColor === 'blue' ? 'cyan' : streamColor === 'red' ? 'orange' : streamColor === 'green' ? 'emerald' : 'pink'}-500`;

          const progress = stream.topics.reduce((acc, t) => acc + t.progress, 0) / (stream.topics.length || 1);
          const tasks = stream.topics.reduce((acc, t) => acc + t.tasks.length, 0);

          return (
            <Link key={stream.id} href={`/streams/${stream.id}`} legacyBehavior>
              <motion.a
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                className="relative cursor-pointer block"
              >
                <div className="bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center text-white text-lg`}>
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
                        transition={{ duration: 1.5, delay: index * 0.2 }}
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
                      <div className="font-semibold text-gray-900">{tasks}</div>
                      <div className="text-gray-500">Tasks</div>
                    </div>
                    <div className={`p-2 rounded-lg bg-${streamColor}-50`}>
                      <div className="font-semibold text-gray-900">{stream.topics.length}</div>
                      <div className="text-gray-500">Topics</div>
                    </div>
                  </div>

                  <div className="mt-auto pt-4">
                    <div className={`w-full text-center py-2 px-4 rounded-xl font-semibold text-white transition-all hover:shadow-lg ${gradient}`}>
                      Explore →
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gray-200 rounded-2xl blur-lg opacity-50 -z-10 transform translate-y-4" />
              </motion.a>
            </Link>
        )})}
        {!isLoading && (!streams || streams.length === 0) && (
            <div className="md:col-span-2 lg:col-span-4 text-center text-gray-500 py-10">
                <p>No learning streams found.</p>
                <p className="text-sm mt-2">You can add new streams from your account settings (feature coming soon!).</p>
            </div>
        )}
      </div>
    </div>
  );
}
