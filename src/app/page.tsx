import { Header } from '@/components/header';
import { FloatingStreamCards } from '@/components/floating-stream-cards';
import { TodayFocus } from '@/components/today-focus';
import { AnimatedMetrics } from '@/components/animated-metrics';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* 1. TOP: Floating Stream Cards */}
        <section className="mb-16">
          <FloatingStreamCards />
        </section>

        {/* 2. MIDDLE: Today's Focus */}
        <section className="mb-16">
          <TodayFocus />
        </section>

        {/* 3. BOTTOM: Animated Metrics */}
        <section>
          <AnimatedMetrics />
        </section>
      </main>
    </div>
  );
}
