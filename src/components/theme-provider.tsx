'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ThemeProviderProps } from 'next-themes/dist/types';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  React.useEffect(() => {
    // Add a listener to apply the cosmic/minimal classes
    const applyThemeClasses = (theme: string | undefined) => {
      const bodyClassList = document.documentElement.classList;
      if (theme === 'dark') {
        bodyClassList.add('cosmic-mode');
        bodyClassList.remove('minimal-mode');
      } else {
        bodyClassList.add('minimal-mode');
        bodyClassList.remove('cosmic-mode');
      }
    };

    // Apply on mount
    const storedTheme = localStorage.getItem('theme') || props.defaultTheme;
    applyThemeClasses(storedTheme);
    
    // Create a MutationObserver to watch for class changes on <html>
    const observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          const newTheme = (mutation.target as HTMLElement).classList.contains('dark') ? 'dark' : 'light';
          applyThemeClasses(newTheme);
        }
      }
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, [props.defaultTheme]);


  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
