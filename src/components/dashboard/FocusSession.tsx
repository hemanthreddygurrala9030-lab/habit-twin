'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Play, Pause, RotateCw, Settings } from 'lucide-react';
import type { LoggedActivity } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface FocusSessionProps {
  onActivityAdded: (activity: LoggedActivity) => void;
}

export function FocusSession({ onActivityAdded }: FocusSessionProps) {
  const { toast } = useToast();
  const [duration, setDuration] = useState(25); // in minutes
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  const resetTimer = useCallback(() => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(duration * 60);
  }, [duration]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            clearInterval(interval!);
            setIsActive(false);
            
            const newActivity: LoggedActivity = {
                id: crypto.randomUUID(),
                name: 'Focus Session',
                platform: 'Digital Twin App',
                duration: duration,
                category: 'productive',
                timestamp: new Date(),
              };
            onActivityAdded(newActivity);
            
            toast({
              title: 'Focus Session Complete!',
              description: `Great job! ${duration} minutes of productive work logged.`,
            });
            
            audioRef.current?.play();
            resetTimer();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval!);
    }
    return () => clearInterval(interval!);
  }, [isActive, isPaused, duration, onActivityAdded, toast, resetTimer]);
  
  useEffect(() => {
    resetTimer();
  }, [duration, resetTimer]);

  const handleStartPause = () => {
    if (!isActive) {
      setIsActive(true);
      setIsPaused(false);
    } else {
      setIsPaused(!isPaused);
    }
  };

  const progress = ((duration * 60 - timeLeft) / (duration * 60)) * 100;

  return (
    <>
      <Card className="relative">
        <CardHeader>
          <CardTitle>Focus Session</CardTitle>
          <CardDescription>Start a timed session to concentrate on a single task.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-8">
          <div className="relative h-48 w-48">
            <Progress
              value={progress}
              className="absolute h-full w-full rotate-[-90deg] rounded-full [&>div]:bg-primary"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-headline text-5xl font-bold tabular-nums">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button size="lg" onClick={handleStartPause}>
              {isActive && !isPaused ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
              {isActive && !isPaused ? 'Pause' : isPaused ? 'Resume' : 'Start'}
            </Button>
            <Button size="lg" variant="outline" onClick={resetTimer} disabled={!isActive && !isPaused && timeLeft === duration*60}>
              <RotateCw className="mr-2 h-5 w-5" />
              Reset
            </Button>
          </div>
        </CardContent>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-4">
              <Settings className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Focus Session Settings</DialogTitle>
              <DialogDescription>
                Set the duration for your focus sessions.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration" className="text-right">
                  Duration (min)
                </Label>
                <Input
                  id="duration"
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(Math.max(1, Number(e.target.value)))}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button">Save changes</Button>
                </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Card>
      <audio ref={audioRef} src="/notification.mp3" preload="auto" />
    </>
  );
}
