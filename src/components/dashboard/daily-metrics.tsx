'use client';

import type { DailyMetrics } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, CheckCircle2, TrendingUp, Target } from 'lucide-react';

interface DailyMetricsProps {
  metrics: DailyMetrics;
}

export default function DailyMetrics({ metrics }: DailyMetricsProps) {
  const { totalFocusTime, tasksCompleted, streamsTouched, streak } = metrics;

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="font-headline">Daily Metrics</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={<Flame className="text-primary" />}
          label="Current Streak"
          value={`${streak} days`}
        />
        <MetricCard
          icon={<Target className="text-primary" />}
          label="Focus Time"
          value={`${totalFocusTime} min`}
        />
        <MetricCard
          icon={<CheckCircle2 className="text-primary" />}
          label="Tasks Done"
          value={tasksCompleted}
        />
        <MetricCard
          icon={<TrendingUp className="text-primary" />}
          label="Streams Touched"
          value={streamsTouched}
        />
      </CardContent>
    </Card>
  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

function MetricCard({ icon, label, value }: MetricCardProps) {
  return (
    <Card className="bg-secondary/50">
      <CardContent className="p-4 flex flex-col items-center justify-center gap-2 text-center">
        <div className="w-8 h-8">{icon}</div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}
