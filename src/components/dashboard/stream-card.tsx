
'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import type { Stream, Topic, Task } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FocusTimer } from './focus-timer';
import { StreamForm } from './stream-form';
import { TopicForm } from './topic-form';
import { TaskForm } from './task-form';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Star, CheckCircle2, Circle, BookOpen, Video, ClipboardList, Link, Timer, MoreVertical, PenSquare, Trash2, Plus, MoreHorizontal, FileText } from 'lucide-react';

interface StreamCardProps {
  stream: Stream;
}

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

export default function StreamCard({ stream }: StreamCardProps) {
  const [focusTimerOpen, setFocusTimerOpen] = useState(false);
  const [streamFormOpen, setStreamFormOpen] = useState(false);
  const [topicFormOpen, setTopicFormOpen] = useState(false);
  const [taskFormOpen, setTaskFormOpen] = useState(false);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [currentStream, setCurrentStream] = useState<Stream | null>(null);
  
  const handleStartFocus = (task: Task) => {
    setSelectedTask(task);
    setFocusTimerOpen(true);
  };
  
  const handleEditStream = () => {
    setCurrentStream(stream);
    setStreamFormOpen(true);
  }

  const handleAddTopic = () => {
    setCurrentStream(stream);
    setSelectedTopic(null);
    setTopicFormOpen(true);
  }
  
  const handleEditTopic = (topic: Topic) => {
    setCurrentStream(stream);
    setSelectedTopic(topic);
    setTopicFormOpen(true);
  }

  const handleAddTask = (topic: Topic) => {
    setSelectedTopic(topic);
    setSelectedTask(null);
    setTaskFormOpen(true);
  }
  
  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setTaskFormOpen(true);
  };
  
  // Placeholder save functions
  const onSaveStream = async (data: any) => console.log("Save stream", data);
  const onSaveTopic = async (data: any) => console.log("Save topic", data);
  const onSaveTask = async (data: any) => console.log("Save task", data);


  return (
    <>
      <Card className="w-full shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4" style={{borderColor: stream.color}}>
        <CardHeader>
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              <CardTitle className="font-headline text-2xl">{stream.name}</CardTitle>
              <CardDescription>{stream.description}</CardDescription>
            </div>
             <div className="flex items-center gap-2">
                {stream.topics.length > 0 && <Badge variant="outline">{stream.topics.length} Topics</Badge>}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={handleEditStream}>
                            <PenSquare className="mr-2 h-4 w-4" /> Edit Stream
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={handleAddTopic}>
                           <Plus className="mr-2 h-4 w-4" /> Add Topic
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Stream
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {stream.topics.map((topic) => (
              <AccordionItem value={topic.id} key={topic.id}>
                <div className="flex items-center w-full" >
                    <AccordionTrigger className="flex-1 hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex-1 text-left">
                            <span className="font-semibold">{topic.name}</span>
                        </div>
                        <div className="flex items-center gap-4 ml-4">
                          <Progress value={topic.progress} className="w-24 md:w-32" />
                          <span className="text-sm text-muted-foreground">{topic.progress}%</span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <div className="pl-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                            <DropdownMenuItem onSelect={() => handleEditTopic(topic)}>
                                <PenSquare className="mr-2 h-4 w-4" /> Edit Topic
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleAddTask(topic)}>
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
                <AccordionContent className="bg-accent/10 dark:bg-accent/20 rounded-md p-4">
                  <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground">
                    <p>Last activity: {format(new Date(topic.lastActivity), "MMM dd, yyyy")}</p>
                    {topic.certificationLink && (
                      <Button asChild variant="link" size="sm">
                        <a href={topic.certificationLink} target="_blank" rel="noopener noreferrer">
                          <Link className="h-4 w-4" /> Certificate
                        </a>
                      </Button>
                    )}
                  </div>
                  {topic.notes && (
                    <div className="mb-4 p-3 border rounded-md bg-background italic text-sm prose prose-sm dark:prose-invert">
                      <p>{topic.notes}</p>
                    </div>
                  )}

                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">Tasks</h4>
                     <Button variant="outline" size="sm" onClick={() => handleAddTask(topic)}>
                        <Plus className="mr-2 h-4 w-4" /> Add Task
                    </Button>
                  </div>
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-2/5">Task</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Due</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {topic.tasks.map((task) => (
                          <TableRow key={task.id}>
                            <TableCell className="font-medium flex items-center gap-2">
                              {task.status === 'Done' ? <Star className="h-4 w-4 fill-primary text-primary" /> : typeIcons[task.type]}
                              {task.name}
                            </TableCell>
                            <TableCell>{statusIcons[task.status]}</TableCell>
                            <TableCell><Badge variant={priorityVariant[task.priority]} className={task.priority === 'Medium' ? 'bg-primary/90 text-primary-foreground': ''}>{task.priority}</Badge></TableCell>
                            <TableCell>{format(new Date(task.dueDate), "MMM dd")}</TableCell>
                            <TableCell className="text-right">
                               <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onSelect={() => handleStartFocus(task)}>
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
                                  <DropdownMenuItem onSelect={() => handleEditTask(task)}>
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
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground h-24">No tasks for this topic yet.</TableCell>
                          </TableRow>
                         )}
                      </TableBody>
                    </Table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
             {stream.topics.length === 0 && (
                <div className="text-center text-muted-foreground p-8 flex flex-col items-center gap-4">
                  <p>No topics in this stream yet. Start by adding one!</p>
                  <Button variant="outline" onClick={handleAddTopic}><Plus className="mr-2 h-4 w-4"/> Add Topic</Button>
                </div>
              )}
          </Accordion>
        </CardContent>
      </Card>
      
      <FocusTimer open={focusTimerOpen} onOpenChange={setFocusTimerOpen} task={selectedTask} />
      
      {currentStream && <StreamForm open={streamFormOpen} onOpenChange={setStreamFormOpen} onSave={onSaveStream} stream={currentStream} />}
      
      {currentStream && <TopicForm open={topicFormOpen} onOpenChange={setTopicFormOpen} onSave={onSaveTopic} stream={currentStream} topic={selectedTopic} />}

      {selectedTopic && <TaskForm open={taskFormOpen} onOpenChange={setTaskFormOpen} onSave={onSaveTask} topic={selectedTopic} task={selectedTask} />}
    </>
  );
}
