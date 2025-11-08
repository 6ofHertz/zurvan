import { BackToDashboard } from '@/components/back-to-dashboard';
import { StreamHeader } from '@/components/stream-header';
import { TopicList } from '@/components/topic-list';
import { StreamsProvider } from '@/lib/streams-context';

export default function StreamPage({ params }: { params: { id: string } }) {
  return (
    <StreamsProvider>
      <div className="min-h-screen bg-gradient-to-br from-zurvan-charcoal via-[#0f1420] to-zurvan-teal/20">
        <BackToDashboard />
        
        <div className="container mx-auto px-6 py-8">
          <StreamHeader streamId={params.id} />
          <TopicList streamId={params.id} />
        </div>
      </div>
    </StreamsProvider>
  );
}
