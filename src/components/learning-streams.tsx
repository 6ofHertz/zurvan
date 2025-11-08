export function LearningStreams() {
  const streams = [
    {
      id: 1,
      name: 'IBM BOOTCAMP',
      progress: 68,
      activeTopics: 3,
      totalTopics: 5,
      nextTask: 'Security Fundamentals',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      name: 'RED HAT ACADEMY',
      progress: 42,
      activeTopics: 2,
      totalTopics: 4,
      nextTask: 'User Management Lab',
      color: 'bg-red-500'
    },
    {
      id: 3,
      name: 'BACHELOR\'S DEGREE',
      progress: 85,
      activeTopics: 4,
      totalTopics: 6,
      nextTask: 'Algorithms Project',
      color: 'bg-green-500'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        LEARNING STREAMS
      </h2>

      <div className="space-y-4">
        {streams.map((stream) => (
          <div key={stream.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
            {/* Stream Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {stream.name}
                </h3>
                <span className="text-sm text-gray-500">
                  {stream.progress}% complete · {stream.activeTopics}/{stream.totalTopics} topics active
                </span>
              </div>
              
              <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                View Details →
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-1000 ${stream.color}`}
                  style={{ width: `${stream.progress}%` }}
                />
              </div>
            </div>

            {/* Next Task */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Next:</span>
              <span className="font-medium text-gray-900">
                {stream.nextTask}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}