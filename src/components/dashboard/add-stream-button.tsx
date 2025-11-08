
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { StreamForm } from './stream-form';

export function AddStreamButton() {
  const [open, setOpen] = useState(false);

  // This is a placeholder for the actual save function
  const handleSave = async (data: any) => {
    console.log('Saving new stream:', data);
    // TODO: Implement server action to persist the new stream
    setOpen(false);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <PlusCircle className="mr-2 h-4 w-4" /> Add Stream
      </Button>
      <StreamForm open={open} onOpenChange={setOpen} onSave={handleSave} />
    </>
  );
}
