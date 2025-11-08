export function TodayFocus() {
  const priorities = [
    {
      id: 1,
      title: 'Complete React Hooks Tutorial',
      stream: 'IBM Bootcamp',
      due: null,
      estimate: 45,
      status: 'in-progress'
    },
    {
      id: 2,
      title: 'Red Hat Lab 4.2',
      stream: 'Red Hat Academy',
      due: 'TODAY',
      estimate: 30,
      status: 'pending'
    },
    {
      id: 3,
      title: 'Math Assignment',
      stream: 'Bachelor\'s Degree',
      due: 'Fri',
      estimate: 60,
      status: 'pending'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        TODAY'S FOCUS (3 PRIORITIES)
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {priorities.map((task) => (
          <div key={task.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
              {task.title}
            </h3>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <span className="w-20">Stream:</span>
                <span className="font-medium">{task.stream}</span>
              </div>
              
              {task.due && (
                <div className="flex items-center text-sm">
                  <span className="w-20">Due:</span>
                  <span className={`font-medium ${
                    task.due === 'TODAY' ? 'text-red-600' : 'text-amber-600'
                  }`}>
                    {task.due}
                  </span>
                </div>
              )}
              
              <div className="flex items-center text-sm text-gray-600">
                <span className="w-20">Estimate:</span>
                <span className="font-medium">{task.estimate}min</span>
              </div>
            </div>

            <button className={`w-full py-2 px-4 rounded-lg font-medium text-white transition-colors ${
              task.status === 'in-progress' 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}>
              {task.status === 'in-progress' ? 'Continue Focus' : 'Start Focus'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}