'use client';

import { createContext, useContext, useMemo } from 'react';
import type { Stream, DailyMetrics, EnrichedStream } from './types';
import { streams as mockStreams, dailyMetrics as mockMetrics } from './data';
import { formatDistanceToNow, isAfter } from 'date-fns';

interface StreamsContextType {
  streams: EnrichedStream[];
  dailyMetrics: DailyMetrics;
}

const StreamsContext = createContext<StreamsContextType | undefined>(undefined);

// Function to enrich stream data with calculated properties
const enrichStreams = (streams: Stream[]): EnrichedStream[] => {
  return streams.map(stream => {
    let totalProgress = 0;
    let pendingTasks = 0;
    let nextDueDate: Date | null = null;
    
    stream.topics.forEach(topic => {
      totalProgress += topic.progress;
      topic.tasks.forEach(task => {
        if (task.status !== 'Done') {
          pendingTasks++;
          const dueDate = new Date(task.dueDate);
          if (!nextDueDate || isAfter(nextDueDate, dueDate)) {
            nextDueDate = dueDate;
          }
        }
      });
    });

    const streamProgress = stream.topics.length > 0 ? Math.round(totalProgress / stream.topics.length) : 0;
    
    return {
      ...stream,
      progress: streamProgress,
      pendingTasks,
      activeTopics: stream.topics.filter(t => t.progress > 0 && t.progress < 100).length,
      nextDue: nextDueDate ? formatDistanceToNow(nextDueDate, { addSuffix: true }) : null,
    };
  });
};

export const StreamsProvider = ({ children }: { children: React.ReactNode }) => {
  const enrichedStreams = useMemo(() => enrichStreams(mockStreams), []);

  const value = {
    streams: enrichedStreams,
    dailyMetrics: mockMetrics,
  };

  return <StreamsContext.Provider value={value}>{children}</StreamsContext.Provider>;
};

export const useStreams = () => {
  const context = useContext(StreamsContext);
  if (context === undefined) {
    throw new Error('useStreams must be used within a StreamsProvider');
  }
  return context;
};
