'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { FilePlus, Bug, Wrench } from 'lucide-react';

interface Change {
  timestamp: string;
  type: 'feature' | 'fix' | 'update';
  description: string;
}

const typeIcons = {
  feature: <FilePlus className="h-4 w-4 text-green-500" />,
  fix: <Bug className="h-4 w-4 text-red-500" />,
  update: <Wrench className="h-4 w-4 text-blue-500" />,
};

const typeColors = {
    feature: 'bg-green-500',
    fix: 'bg-red-500',
    update: 'bg-blue-500',
}

export function ChangeTimeline() {
  const [changes, setChanges] = useState<Change[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    function updateChanges() {
        if (typeof window !== 'undefined') {
            const storedChanges = JSON.parse(localStorage.getItem('zurvan-changes') || '[]');
            setChanges(storedChanges.sort((a: Change, b: Change) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
        }
    }
    
    updateChanges();

    window.addEventListener('storage', updateChanges);

    return () => {
      window.removeEventListener('storage', updateChanges);
    };
  }, []);

  if (!isMounted) {
    return (
        <Card className="rounded-3xl shadow-xl border border-gray-100">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900 text-center">
                System Evolution
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                    <p className="text-sm text-gray-500 text-center py-8">Loading changes...</p>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="rounded-3xl shadow-xl border border-gray-100">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-gray-900 text-center">
          System Evolution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            <AnimatePresence>
              {changes.length > 0 ? changes.map((change, index) => (
                <motion.div
                  key={`${change.timestamp}-${change.description}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 pt-1">
                     <div className={`w-4 h-4 rounded-full flex items-center justify-center ${typeColors[change.type]}`}>
                        {typeIcons[change.type]}
                     </div>
                  </div>
                  <div className='w-full'>
                    <div className="text-xs text-gray-500 font-mono">
                      {new Date(change.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="text-gray-800 text-sm">{change.description}</div>
                  </div>
                </motion.div>
              )) : (
                <p className="text-sm text-gray-500 text-center py-8">No system changes logged yet.</p>
              )}
            </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
