import { Header } from '@/components/header';
import { TodayFocus } from '@/components/today-focus';
import { LearningStreams } from '@/components/learning-streams';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Today's Focus Section */}
        <section className="mb-12">
          <TodayFocus />
        </section>

        {/* Learning Streams Section */}
        <section>
          <LearningStreams />
        </section>
      </main>
    </div>
  );
}
