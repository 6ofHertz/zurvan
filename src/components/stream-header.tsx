'use client';

import { useStreams } from '@/lib/streams-context';
import { notFound } from 'next/navigation';

export function StreamHeader({ streamId }: { streamId: string }) {
  const { streams } = useStreams();
  const stream = streams.find((s) => s.id === streamId);

  if (!stream) {
    notFound();
  }
  
  return (
    <div className="mb-12 text-center">
      <h1 className="text-5xl font-light font-headline text-zurvan-gold mb-3 flex items-center justify-center gap-4">
        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: stream.color }} />
        {stream.name}
      </h1>
      <p className="text-xl text-zurvan-gold/70">{stream.description}</p>
    </div>
  );
}
