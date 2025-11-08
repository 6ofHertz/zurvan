import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function StreamDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">
            Stream Details
          </h1>
          <Button asChild variant="outline">
            <Link href="/">
              ← Back to Dashboard
            </Link>
          </Button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Stream ID: <span className="text-blue-600">{params.id}</span>
          </h2>
          <p className="text-gray-600">
            This is the detail page for a specific learning stream. You can add more detailed components here, such as a list of topics, tasks, and specific metrics related to this stream.
          </p>
        </div>
      </main>
    </div>
  );
}
