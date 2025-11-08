
'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Stream } from '@/lib/types';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

const streamFormSchema = z.object({
  name: z.string().min(3, { message: 'Stream name must be at least 3 characters.' }),
  description: z.string().optional(),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, { message: 'Please select a valid color.' }),
});

type StreamFormValues = z.infer<typeof streamFormSchema>;

interface StreamFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: StreamFormValues) => Promise<void>;
  stream?: Stream | null;
}

const colorSwatches = ['#3498db', '#2ecc71', '#e74c3c', '#9b59b6', '#f1c40f', '#1abc9c', '#e67e22', '#34495e'];

export function StreamForm({ open, onOpenChange, onSave, stream }: StreamFormProps) {
  const form = useForm<StreamFormValues>({
    resolver: zodResolver(streamFormSchema),
    defaultValues: {
      name: '',
      description: '',
      color: colorSwatches[0],
    },
  });

  useEffect(() => {
    if (stream) {
      form.reset({
        name: stream.name,
        description: stream.description,
        color: stream.color,
      });
    } else {
      form.reset({
        name: '',
        description: '',
        color: colorSwatches[0],
      });
    }
  }, [stream, open, form]);

  const onSubmit = async (data: StreamFormValues) => {
    await onSave(data);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{stream ? 'Edit Stream' : 'Add New Stream'}</DialogTitle>
          <DialogDescription>
            Streams are broad areas of knowledge you want to explore.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Stream Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Frontend Development" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A brief description of this learning stream." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Color</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="grid grid-cols-8 gap-2"
                    >
                      {colorSwatches.map((color) => (
                        <RadioGroupItem
                          key={color}
                          value={color}
                          className="h-8 w-8 rounded-full border-2 border-transparent"
                          style={{ backgroundColor: color }}
                          aria-label={color}
                        >
                            <span className={cn(
                                "flex items-center justify-center h-full w-full rounded-full",
                                field.value === color ? 'ring-2 ring-offset-2 ring-offset-background ring-ring' : ''
                            )}>
                            </span>
                        </RadioGroupItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Saving...' : 'Save Stream'}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
