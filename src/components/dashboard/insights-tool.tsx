'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { BrainCircuit, Sparkles } from 'lucide-react';
import { generateInsightsAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';

const insightsFormSchema = z.object({
  learningGoals: z.string().min(10, { message: 'Please describe your goals in a bit more detail.' }),
  learningSchedule: z.string().min(10, { message: 'Please describe your schedule and activities.' }),
});

type InsightsFormValues = z.infer<typeof insightsFormSchema>;

export function InsightsTool() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<InsightsFormValues>({
    resolver: zodResolver(insightsFormSchema),
    defaultValues: {
      learningGoals: '',
      learningSchedule: '',
    },
  });

  async function onSubmit(data: InsightsFormValues) {
    setLoading(true);
    setInsights(null);
    const result = await generateInsightsAction(data);
    setLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Insights',
        description: result.error,
      });
    } else if(result.insights) {
      setInsights(result.insights);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" className="h-14 w-14 rounded-full shadow-lg">
          <BrainCircuit className="h-6 w-6" />
          <span className="sr-only">Get Personalized Insights</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <BrainCircuit className="text-primary" />
            Personalized Learning Insights
          </DialogTitle>
          <DialogDescription>
            Let AI analyze your learning patterns and provide suggestions to help you improve.
          </DialogDescription>
        </DialogHeader>

        {!insights && !loading && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="learningGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are your learning goals?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'Become a proficient React developer', 'Prepare for a certification exam...'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="learningSchedule"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your typical learning schedule and activities.</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'I study 1 hour every weekday evening. I mostly watch videos and do coding exercises...'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  Generate Insights
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}

        {loading && (
           <div className="space-y-4 py-4">
             <Skeleton className="h-4 w-3/4" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-1/2" />
           </div>
        )}

        {insights && (
          <Card className="my-4 bg-secondary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Sparkles /> Your Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{insights}</p>
               <DialogFooter className="mt-4">
                <Button onClick={() => { setInsights(null); form.reset(); }}>
                  Start Over
                </Button>
              </DialogFooter>
            </CardContent>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  );
}
