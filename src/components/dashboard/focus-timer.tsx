'use client';

import { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import type { Task } from '@/lib/types';

interface FocusTimerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
}

const POMODORO_DURATION = 25 * 60;
const SIMPLE_DURATION = 0;

export function FocusTimer({ open, onOpenChange, task }: FocusTimerProps) {
  const [mode, setMode] = useState<'pomodoro' | 'simple'>('pomodoro');
  const [time, setTime] = useState(POMODORO_DURATION);
  const [isActive, setIsActive] = useState(false);

  const formatTime = (seconds: number) => {
    if (mode === 'simple') {
      const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
      const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
      const s = (seconds % 60).toString().padStart(2, '0');
      return `${h}:${m}:${s}`;
    }
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  
  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTime(mode === 'pomodoro' ? POMODORO_DURATION : SIMPLE_DURATION);
  }, [mode]);

  useEffect(() => {
    resetTimer();
  }, [mode, resetTimer]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => {
        setTime(prevTime => {
          if (mode === 'pomodoro') {
            if (prevTime <= 1) {
              clearInterval(interval!);
              setIsActive(false);
              // TODO: Add notification for pomodoro end
              return 0;
            }
            return prevTime - 1;
          }
          return prevTime + 1; // Simple mode counts up
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, mode]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline">
            <Timer className="text-primary" />
            Focus Session
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-muted-foreground mb-2">Task: <span className="font-bold text-foreground">{task?.name}</span></p>
          <Tabs value={mode} onValueChange={(value) => setMode(value as 'pomodoro' | 'simple')} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="pomodoro">Pomodoro</TabsTrigger>
              <TabsTrigger value="simple">Simple Timer</TabsTrigger>
            </TabsList>
            <TabsContent value="pomodoro" className="text-center">
              <div className="font-mono text-8xl my-6">{formatTime(time)}</div>
            </TabsContent>
            <TabsContent value="simple" className="text-center">
              <div className="font-mono text-6xl my-8">{formatTime(time)}</div>
            </TabsContent>
          </Tabs>
        </div>
        <DialogFooter>
          <div className="flex w-full justify-center gap-4">
            <Button variant="outline" size="icon" onClick={resetTimer}>
              <RotateCcw />
            </Button>
            <Button size="lg" onClick={() => setIsActive(!isActive)}>
              {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
              {isActive ? 'Pause' : 'Start'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
