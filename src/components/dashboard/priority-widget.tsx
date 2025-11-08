'use client';

import type { Task } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Target } from 'lucide-react';

interface PriorityWidgetProps {
  tasks: Task[];
}

export default function PriorityWidget({ tasks }: PriorityWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Target className="text-primary" />
          Today's Priorities
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {tasks.slice(0, 3).map((task) => (
          <div key={task.id} className="p-3 rounded-lg bg-secondary/50 flex justify-between items-center">
            <div>
              <p className="font-semibold">{task.name}</p>
              <p className="text-xs text-muted-foreground">
                Due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
              </p>
            </div>
            <Badge variant={task.priority === 'High' ? 'destructive' : task.priority === 'Medium' ? 'default' : 'secondary'} className={task.priority === 'Medium' ? 'bg-primary/80': ''}>
              {task.priority}
            </Badge>
          </div>
        ))}
        {tasks.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No priority tasks set.</p>}
      </CardContent>
    </Card>
  );
}
