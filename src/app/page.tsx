import { dailyMetrics, streams, priorityTasks } from '@/lib/data';
import type { Stream } from '@/lib/types';
import Header from '@/components/dashboard/header';
import PriorityWidget from '@/components/dashboard/priority-widget';
import DailyMetrics from '@/components/dashboard/daily-metrics';
import StreamCard from '@/components/dashboard/stream-card';
import { InsightsTool } from '@/components/dashboard/insights-tool';
import { AddStreamButton } from '@/components/dashboard/add-stream-button';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <PriorityWidget tasks={priorityTasks} />
          <DailyMetrics metrics={dailyMetrics} />
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-headline text-3xl tracking-tight">Learning Streams</h2>
            <AddStreamButton />
          </div>
          <div className="grid gap-4 md:gap-8">
            {streams.map((stream: Stream) => (
              <StreamCard key={stream.id} stream={stream} />
            ))}
          </div>
        </div>
      </main>
      <div className="fixed bottom-6 right-6">
        <InsightsTool />
      </div>
    </div>
  );
}
