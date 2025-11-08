'use client';

import { motion } from 'framer-motion';

export function FloatingStreamCards() {
  const streams = [
    {
      id: 1,
      name: 'IBM Bootcamp',
      progress: 68,
      color: 'from-blue-500 to-cyan-500',
      textColor: 'text-blue-600',
      tasks: 3,
      topics: 5,
      icon: '🔒',
      description: 'Cybersecurity & SIEM',
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      name: 'Red Hat Academy',
      progress: 42,
      color: 'from-red-500 to-orange-500',
      textColor: 'text-red-600',
      tasks: 2,
      topics: 4,
      icon: '🐧',
      description: 'Linux System Administration',
      gradient: 'bg-gradient-to-br from-red-500 to-orange-500'
    },
    {
      id: 3,
      name: 'Skillsoft Percipio',
      progress: 25,
      color: 'from-green-500 to-emerald-500',
      textColor: 'text-green-600',
      tasks: 4,
      topics: 8,
      icon: '📚',
      description: 'Cloud & Soft Skills',
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-500'
    },
    {
      id: 4,
      name: 'Computer Science',
      progress: 85,
      color: 'from-purple-500 to-pink-500',
      textColor: 'text-purple-600',
      tasks: 2,
      topics: 6,
      icon: '💻',
      description: 'Bachelors Degree',
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-500'
    }
  ];

  const getHexColor = (tailwindColor: string) => {
    const colorMap: { [key: string]: string } = {
      'blue-500': '#3b82f6',
      'cyan-500': '#06b6d4',
      'red-500': '#ef4444',
      'orange-500': '#f97316',
      'green-500': '#22c55e',
      'emerald-500': '#10b981',
      'purple-500': '#a855f7',
      'pink-500': '#ec4899',
    };
    const colorName = tailwindColor.split('-').slice(1).join('-');
    return colorMap[colorName] || '#000000';
  };
  
  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Your Learning Universe
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {streams.map((stream, index) => {
          const [fromColor, toColor] = stream.color.split(' ').map(c => getHexColor(c));
          
          return (
          <motion.div
            key={stream.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              y: -8,
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            className="relative"
          >
            {/* Floating Card */}
            <div className="bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
              
              {/* Header with Icon */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-xl ${stream.gradient} flex items-center justify-center text-white text-lg`}>
                    {stream.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{stream.name}</h3>
                    <p className="text-sm text-gray-500">{stream.description}</p>
                  </div>
                </div>
              </div>

              {/* Animated Progress Ring */}
              <div className="relative w-20 h-20 mx-auto mb-4">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  {/* Progress circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke={`url(#gradient-${stream.id})`}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: stream.progress / 100 }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                  />
                  <defs>
                    <linearGradient id={`gradient-${stream.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={fromColor} />
                      <stop offset="100%" stopColor={toColor} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-900">{stream.progress}%</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 text-center text-sm">
                <div className={`p-2 rounded-lg bg-blue-50`}>
                  <div className="font-semibold text-gray-900">{stream.tasks}</div>
                  <div className="text-gray-500">Tasks</div>
                </div>
                <div className={`p-2 rounded-lg bg-blue-50`}>
                  <div className="font-semibold text-gray-900">{stream.topics}</div>
                  <div className="text-gray-500">Topics</div>
                </div>
              </div>

              {/* Action Button */}
              <button className={`w-full mt-4 py-2 px-4 rounded-xl font-semibold text-white transition-all hover:shadow-lg ${stream.gradient}`}>
                Explore →
              </button>
            </div>

            {/* Floating Shadow Effect */}
            <div className="absolute inset-0 bg-gray-200 rounded-2xl blur-lg opacity-50 -z-10 transform translate-y-4" />
          </motion.div>
        )})}
      </div>
    </div>
  );
}
