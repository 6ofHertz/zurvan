'use client';

import Link from 'next/link';
import { useStreams } from '@/lib/streams-context';

export function StreamGrid() {
  const { streams } = useStreams();

  // A simple function to get the right emoji based on progress
  const getProgressEmoji = (progress: number) => {
    if (progress >= 80) return '🎯';
    if (progress >= 60) return '✅';
    if (progress >= 40) return '🔥';
    return '⏳';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {streams.map((stream) => (
        <Link
          key={stream.id}
          href={`/streams/${stream.id}`}
          className="group"
        >
          <div className="bg-zurvan-charcoal/80 backdrop-blur-sm border border-zurvan-gold/20 rounded-2xl p-6 hover:border-zurvan-gold/40 hover:shadow-2xl hover:shadow-zurvan-gold/10 transition-all duration-300 hover:scale-105 h-full flex flex-col">
            
            {/* Stream Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-headline text-zurvan-gold">
                {stream.name}
              </h3>
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: stream.color }}
              />
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-zurvan-gold/70 mb-1">
                <span>Progress {getProgressEmoji(stream.progress)}</span>
                <span>{stream.progress}%</span>
              </div>
              <div className="w-full bg-zurvan-teal/20 rounded-full h-2">
                <div 
                  className="bg-zurvan-gold h-2 rounded-full transition-all duration-500"
                  style={{ width: `${stream.progress}%` }}
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="text-sm text-zurvan-gold/60 space-y-1 mt-auto">
              <div>{stream.pendingTasks} tasks pending</div>
              <div>{stream.activeTopics} active topics</div>
              {stream.nextDue && (
                <div className="text-amber-400">
                  Due: {stream.nextDue}
                </div>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
