// lib/change-logger.ts
'use client';

export function logChange(description: string, type: 'feature' | 'fix' | 'update' = 'update') {
  // Ensure this only runs on the client-side
  if (typeof window !== 'undefined') {
    try {
      const changes = JSON.parse(localStorage.getItem('zurvan-changes') || '[]');
      // Avoid adding duplicate initial logs
      if (changes.some((c: any) => c.description === description)) {
        return;
      }
      changes.push({
        timestamp: new Date().toISOString(),
        type,
        description,
        version: '0.1.0' // We can manage this version manually for now
      });
      // Keep the log from getting too long, for now
      if(changes.length > 10) changes.shift();
      
      localStorage.setItem('zurvan-changes', JSON.stringify(changes));
      // Dispatch a storage event to notify other components if needed
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error("Failed to log change to localStorage:", error);
    }
  }
}
