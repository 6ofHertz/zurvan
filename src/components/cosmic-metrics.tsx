'use client';

import { useStreams } from '@/lib/streams-context';

export function CosmicMetrics() {
  const { dailyMetrics } = useStreams();
  
  const metrics = [
    { icon: '🔥', label: 'Streak', value: `${dailyMetrics.streak}d` },
    { icon: '⏱️', label: 'Focus', value: `${dailyMetrics.totalFocusTime}m` },
    { icon: '✅', label: 'Tasks', value: dailyMetrics.tasksCompleted },
    { icon: '🌟', label: 'Streams', value: dailyMetrics.streamsTouched },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zurvan-charcoal/90 backdrop-blur-md border-t border-zurvan-gold/20">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-around items-center">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <div className="flex items-center justify-center space-x-2">
                <span className="text-lg">{metric.icon}</span>
                <div className="text-right">
                  <div className="text-zurvan-gold font-semibold text-sm">
                    {metric.value}
                  </div>
                  <div className="text-zurvan-gold/50 text-xs">
                    {metric.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
