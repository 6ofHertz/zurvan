'use client';

import { useStreams } from '@/lib/streams-context';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Progress } from './ui/progress';
import { BookOpen, CheckCircle2, Circle, ClipboardList, FileText, Link, MoreHorizontal, MoreVertical, PenSquare, Plus, Star, Timer, Trash2, Video } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

const statusIcons = {
  'Done': <CheckCircle2 className="h-4 w-4 text-green-500" />,
  'In Progress': <Circle className="h-4 w-4 text-yellow-500 animate-pulse" />,
  'To Do': <Circle className="h-4 w-4 text-muted-foreground" />,
};

const typeIcons = {
  Reading: <BookOpen className="h-4 w-4 text-muted-foreground" />,
  Video: <Video className="h-4 w-4 text-muted-foreground" />,
  Practice: <ClipboardList className="h-4 w-4 text-muted-foreground" />,
};

const priorityVariant = {
  High: 'destructive' as const,
  Medium: 'default' as const,
  Low: 'secondary' as const,
};

export function TopicList({ streamId }: { streamId: string }) {
  const { streams } = useStreams();
  const stream = streams.find((s) => s.id === streamId);

  if (!stream) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {stream.topics.map((topic) => (
          <AccordionItem value={topic.id} key={topic.id} className="bg-zurvan-charcoal/60 backdrop-blur-sm border border-zurvan-gold/20 rounded-2xl overflow-hidden">
             <div className="flex items-center w-full px-6" >
                <AccordionTrigger className="flex-1 hover:no-underline py-4">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex-1 text-left">
                        <span className="font-semibold text-lg text-zurvan-gold/90">{topic.name}</span>
                    </div>
                    <div className="flex items-center gap-4 ml-4">
                      <Progress value={topic.progress} className="w-24 md:w-32 h-2 bg-zurvan-teal/30 [&>*]:bg-zurvan-gold" />
                      <span className="text-sm text-muted-foreground">{topic.progress}%</span>
                    </div>
                  </div>
                </AccordionTrigger>
                <div className="pl-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-zurvan-gold/70 hover:text-zurvan-gold hover:bg-zurvan-gold/10" onClick={(e) => e.stopPropagation()}>
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenuItem>
                            <PenSquare className="mr-2 h-4 w-4" /> Edit Topic
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Plus className="mr-2 h-4 w-4" /> Add Task
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Topic
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
            </div>
            <AccordionContent className="bg-black/20 p-6">
              <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground">
                <p>Last activity: {format(new Date(topic.lastActivity), "MMM dd, yyyy")}</p>
                {topic.certificationLink && (
                  <Button asChild variant="link" size="sm" className="text-zurvan-gold/80 hover:text-zurvan-gold">
                    <a href={topic.certificationLink} target="_blank" rel="noopener noreferrer">
                      <Link className="h-4 w-4 mr-2" /> Certificate
                    </a>
                  </Button>
                )}
              </div>
              {topic.notes && (
                <div className="mb-4 p-3 border border-zurvan-teal/20 rounded-md bg-zurvan-charcoal/50 italic text-sm prose prose-sm dark:prose-invert max-w-none text-gray-300">
                  <p>{topic.notes}</p>
                </div>
              )}

              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-zurvan-gold/90">Tasks</h4>
                 <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" /> Add Task
                </Button>
              </div>
              <div className="border border-zurvan-teal/20 rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-zurvan-teal/20">
                      <TableHead className="w-2/5 text-white/80">Task</TableHead>
                      <TableHead className="text-white/80">Status</TableHead>
                      <TableHead className="text-white/80">Priority</TableHead>
                      <TableHead className="text-white/80">Due</TableHead>
                      <TableHead className="text-right text-white/80">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topic.tasks.map((task) => (
                      <TableRow key={task.id} className="border-zurvan-teal/20">
                        <TableCell className="font-medium flex items-center gap-2 text-gray-300">
                          {task.status === 'Done' ? <Star className="h-4 w-4 fill-zurvan-gold text-zurvan-gold" /> : typeIcons[task.type]}
                          {task.name}
                        </TableCell>
                        <TableCell>{statusIcons[task.status]}</TableCell>
                        <TableCell><Badge variant={priorityVariant[task.priority]} className={task.priority === 'Medium' ? 'bg-primary/90 text-primary-foreground': ''}>{task.priority}</Badge></TableCell>
                        <TableCell className="text-gray-400">{format(new Date(task.dueDate), "MMM dd")}</TableCell>
                        <TableCell className="text-right">
                           <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-zurvan-gold/70 hover:text-zurvan-gold hover:bg-zurvan-gold/10">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Timer className="mr-2 h-4 w-4" />
                                Focus Session
                              </DropdownMenuItem>
                              {task.proofUrl && (
                                <DropdownMenuItem asChild>
                                  <a href={task.proofUrl} target="_blank" rel="noopener noreferrer">
                                    <FileText className="mr-2 h-4 w-4" /> View Proof
                                  </a>
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <PenSquare className="mr-2 h-4 w-4" />
                                Edit Task
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Task
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                     {topic.tasks.length === 0 && (
                      <TableRow className="border-zurvan-teal/20">
                        <TableCell colSpan={5} className="text-center text-muted-foreground h-24">No tasks for this topic yet.</TableCell>
                      </TableRow>
                     )}
                  </TableBody>
                </Table>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
       {stream.topics.length === 0 && (
          <div className="text-center text-muted-foreground p-8 flex flex-col items-center gap-4">
            <p>No topics in this stream yet. Start by adding one!</p>
            <Button variant="outline"><Plus className="mr-2 h-4 w-4"/> Add Topic</Button>
          </div>
        )}
    </div>
  );
}
