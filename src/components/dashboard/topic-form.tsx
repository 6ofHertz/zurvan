
'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Topic, Stream } from '@/lib/types';
import { useEffect } from 'react';

const topicFormSchema = z.object({
  name: z.string().min(3, { message: 'Topic name must be at least 3 characters.' }),
  notes: z.string().optional(),
  certificationLink: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
});

type TopicFormValues = z.infer<typeof topicFormSchema>;

interface TopicFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: TopicFormValues) => Promise<void>;
  stream: Stream | null;
  topic?: Topic | null;
}

export function TopicForm({ open, onOpenChange, onSave, stream, topic }: TopicFormProps) {
  const form = useForm<TopicFormValues>({
    resolver: zodResolver(topicFormSchema),
    defaultValues: {
      name: '',
      notes: '',
      certificationLink: '',
    },
  });

  useEffect(() => {
    if (topic) {
      form.reset({
        name: topic.name,
        notes: topic.notes,
        certificationLink: topic.certificationLink,
      });
    } else {
      form.reset({
        name: '',
        notes: '',
        certificationLink: '',
      });
    }
  }, [topic, open, form]);

  const onSubmit = async (data: TopicFormValues) => {
    await onSave(data);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{topic ? 'Edit Topic' : 'Add New Topic'}</DialogTitle>
          <DialogDescription>
            Topics are specific subjects within the '{stream?.name}' stream.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Advanced React Hooks" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Your personal notes about this topic." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="certificationLink"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Certification Link (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/certificate" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Saving...' : 'Save Topic'}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
