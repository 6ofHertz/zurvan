'use client';

import { motion } from 'framer-motion';
import type { Task } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface TodayFocusProps {
  tasks: Task[] | null;
  isLoading: boolean;
}

export function TodayFocus({ tasks, isLoading }: TodayFocusProps) {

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
        {isLoading && Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-64 w-full rounded-2xl" />
        ))}
        {!isLoading && tasks && tasks.map((task, index) => {
          const color = task.priority === 'High' ? 'red' : task.status === 'In Progress' ? 'blue' : 'gray';

          return (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`border-2 rounded-2xl p-6 transition-all flex flex-col ${
                color === 'red' ? 'border-red-200 bg-red-50'
                : color === 'blue' ? 'border-blue-200 bg-blue-50'
                : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                  {task.name}
                </h3>
                {task.dueDate && (
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    new Date(task.dueDate).toDateString() === new Date().toDateString()
                      ? 'bg-red-500 text-white' 
                      : 'bg-amber-500 text-white'
                  }`}>
                    DUE {new Date(task.dueDate).toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}
                  </span>
                )}
              </div>
              
              {task.status === 'In Progress' && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>...%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className={`h-2 rounded-full bg-blue-500`}
                      initial={{ width: 0 }}
                      animate={{ width: `50%` }} // Placeholder progress
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-16">Priority:</span>
                  <span className="font-medium text-gray-900">{task.priority}</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-16">Estimate:</span>
                  <span className="font-medium text-gray-900">{task.estimatedTime || 'N/A'} min</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full mt-auto py-3 px-4 rounded-xl font-semibold text-white transition-all ${
                  task.status === 'In Progress'
                    ? 'bg-green-600 hover:bg-green-700'
                    : `bg-${color === 'gray' ? 'blue' : color}-600 hover:bg-${color === 'gray' ? 'blue' : color}-700`
                } shadow-lg hover:shadow-xl`}
              >
                {task.status === 'In Progress' ? '🚀 Continue Focus' : '🎯 Start Focus'}
              </motion.button>
            </motion.div>
          )
        })}
         {!isLoading && (!tasks || tasks.length === 0) && (
            <p className="lg:col-span-3 text-center text-gray-500 py-12">No priority tasks for today. Great job!</p>
         )}
      </div>
    </div>
  );
}
