import { Header } from '@/components/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function StreamDetailPage({ params }: { params: { id: string } }) {
  // Find stream data based on params.id - for now, we'll use a placeholder
  const stream = {
      name: "Stream Details",
      description: "Details for stream",
      progress: 50,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button asChild variant="outline" className="mb-6">
            <Link href="/">
              ← Back to Dashboard
            </Link>
        </Button>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {stream.name} (ID: {params.id})
            </h1>
            <p className="text-gray-600 mb-8">
              {stream.description} - {stream.progress}% Complete
            </p>
            
            {/* Placeholder for stream content */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
              <p className="text-gray-500">Stream detail content coming soon...</p>
              <p className="text-sm text-gray-400 mt-2">
                Topics, tasks, and progress analytics will appear here
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
