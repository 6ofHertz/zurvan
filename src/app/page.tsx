import { StreamGrid } from '@/components/stream-grid';
import { CosmicMetrics } from '@/components/cosmic-metrics';
import { Header } from '@/components/header';
import { StreamsProvider } from '@/lib/streams-context';

export default function Home() {
  return (
    <StreamsProvider>
      <div className="min-h-screen bg-gradient-to-br from-zurvan-charcoal via-[#0f1420] to-zurvan-teal/20">
        <Header />
        
        {/* Main Content - Centered Stream Cards */}
        <main className="container mx-auto px-6 py-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light font-headline text-zurvan-gold mb-2">
              Master Infinite Progress
            </h1>
            <p className="text-zurvan-gold/70 text-lg">
              Infinite time. Finite focus.
            </p>
          </div>

          {/* Floating Stream Cards Grid */}
          <StreamGrid />
        </main>

        {/* Bottom Cosmic Metrics Bar */}
        <CosmicMetrics />
      </div>
    </StreamsProvider>
  );
}
