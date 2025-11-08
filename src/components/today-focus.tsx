'use client';

import { motion } from 'framer-motion';

export function TodayFocus() {
  const priorities = [
    {
      id: 1,
      title: 'Complete React Hooks Tutorial',
      stream: 'IBM Bootcamp',
      due: null,
      estimate: 45,
      status: 'in-progress',
      progress: 60,
      color: 'blue'
    },
    {
      id: 2,
      title: 'Red Hat Lab 4.2 - User Management',
      stream: 'Red Hat Academy', 
      due: 'TODAY',
      estimate: 30,
      status: 'pending',
      progress: 0,
      color: 'red'
    },
    {
      id: 3,
      title: 'Algorithms Assignment - Sorting',
      stream: 'Computer Science',
      due: 'Fri',
      estimate: 60,
      status: 'pending',
      progress: 0,
      color: 'purple'
    }
  ];

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-gray-900 mb-8 text-center"
      >
        🎯 TODAY'S FOCUS
      </motion.h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {priorities.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`border-2 rounded-2xl p-6 transition-all ${
              task.due === 'TODAY' 
                ? 'border-red-200 bg-red-50' 
                : task.status === 'in-progress'
                ? 'border-blue-200 bg-blue-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            {/* Task Header */}
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                {task.title}
              </h3>
              {task.due && (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  task.due === 'TODAY' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-amber-500 text-white'
                }`}>
                  {task.due}
                </span>
              )}
            </div>
            
            {/* Progress Bar */}
            {task.status === 'in-progress' && (
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{task.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div 
                    className={`h-2 rounded-full bg-${task.color}-500`}
                    initial={{ width: 0 }}
                    animate={{ width: `${task.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
            )}

            {/* Task Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm">
                <span className="text-gray-500 w-16">Stream:</span>
                <span className="font-medium text-gray-900">{task.stream}</span>
              </div>
              
              <div className="flex items-center text-sm">
                <span className="text-gray-500 w-16">Estimate:</span>
                <span className="font-medium text-gray-900">{task.estimate}min</span>
              </div>
            </div>

            {/* Action Button */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all ${
                task.status === 'in-progress'
                  ? 'bg-green-600 hover:bg-green-700'
                  : `bg-${task.color}-600 hover:bg-${task.color}-700`
              } shadow-lg hover:shadow-xl`}
            >
              {task.status === 'in-progress' ? '🚀 Continue Focus' : '🎯 Start Focus'}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
