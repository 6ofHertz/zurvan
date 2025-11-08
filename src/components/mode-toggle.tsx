'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, Sparkles, Wand2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  const isCosmic = theme === 'dark';

  const toggleTheme = () => {
    setTheme(isCosmic ? 'light' : 'dark');
  };

  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="mode-switch" className="flex items-center gap-1 cursor-pointer">
        {isCosmic ? <Sparkles className="h-4 w-4 text-primary" /> : <Wand2 className="h-4 w-4" />}
        <span>{isCosmic ? 'Cosmic' : 'Minimal'}</span>
      </Label>
      <Switch id="mode-switch" checked={isCosmic} onCheckedChange={toggleTheme} />
    </div>
  );
}
