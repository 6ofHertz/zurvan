'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { DailyMetrics } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface AnimatedMetricsProps {
  metrics: DailyMetrics | null;
  isLoading: boolean;
}

export function AnimatedMetrics({ metrics, isLoading }: AnimatedMetricsProps) {
  // Dummy data, to be replaced by dynamic data later
  const streamData = [
    { name: 'IBM Bootcamp', value: 35, color: '#3b82f6' },
    { name: 'Red Hat Academy', value: 25, color: '#ef4444' },
    { name: 'Skillsoft Percipio', value: 20, color: '#10b981' },
    { name: 'Computer Science', value: 20, color: '#8b5cf6' }
  ];

  const weeklyData = [
    { day: 'Mon', focus: 120, tasks: 4 },
    { day: 'Tue', focus: 90, tasks: 3 },
    { day: 'Wed', focus: 150, tasks: 5 },
    { day: 'Thu', focus: 180, tasks: 6 },
    { day: 'Fri', focus: 60, tasks: 2 },
    { day: 'Sat', focus: 200, tasks: 7 },
    { day: 'Sun', focus: 80, tasks: 3 }
  ];

  const quickMetrics = [
    { label: 'Current Streak', value: metrics?.streak || 0, unit: 'days', icon: '🔥' },
    { label: 'Today\'s Focus', value: metrics?.totalFocusTime || 0, unit: 'mins', icon: '⏱️' },
    { label: 'Tasks Completed', value: metrics?.tasksCompleted || 0, unit: 'tasks', icon: '✅' },
    { label: 'Streams Touched', value: metrics?.streamsTouched || 0, unit: 'topics', icon: '🎯' }
  ];

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <Skeleton className="h-8 w-1/2 mx-auto mb-8" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-gray-900 mb-8 text-center"
      >
        📊 LEARNING ANALYTICS
      </motion.h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {quickMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="text-center p-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl border border-gray-200"
          >
            <div className="text-3xl mb-2">{metric.icon}</div>
            <motion.div 
              className="text-3xl font-bold text-gray-900 mb-1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2, type: "spring" }}
            >
              {metric.value}
            </motion.div>
            <div className="text-gray-600">{metric.label}</div>
            <div className="text-sm text-gray-500">{metric.unit}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Stream Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={streamData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {streamData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Weekly Progress
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar 
                  dataKey="focus" 
                  fill="#3b82f6" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
