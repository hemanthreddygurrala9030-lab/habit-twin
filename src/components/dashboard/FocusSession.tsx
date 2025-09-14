'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Play, Pause, RotateCw, Settings, Coffee } from 'lucide-react';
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

type SessionType = 'focus' | 'break';

export function FocusSession({ onActivityAdded }: FocusSessionProps) {
  const { toast } = useToast();
  const [focusDuration, setFocusDuration] = useState(25); // in minutes
  const [breakDuration, setBreakDuration] = useState(5); // in minutes
  const [sessionType, setSessionType] = useState<SessionType>('focus');
  const [timeLeft, setTimeLeft] = useState(focusDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const resetTimer = useCallback(
    (isNewSession = true) => {
      setIsActive(false);
      setSessionType('focus');
      setTimeLeft(focusDuration * 60);
      if (!isNewSession) {
        toast({
          title: 'Session Reset',
          description: 'Your focus timer has been reset.',
        });
      }
    },
    [focusDuration, toast]
  );

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      audioRef.current?.play();

      if (sessionType === 'focus') {
        const newActivity: LoggedActivity = {
          id: crypto.randomUUID(),
          name: 'Focus Session',
          platform: 'Digital Twin App',
          duration: focusDuration,
          category: 'productive',
          timestamp: new Date(),
        };
        onActivityAdded(newActivity);

        toast({
          title: 'Focus Session Complete!',
          description: `Time for a ${breakDuration}-minute break.`,
        });

        setSessionType('break');
        setTimeLeft(breakDuration * 60);
        setIsActive(true); // Automatically start the break
      } else {
        toast({
          title: 'Break is over!',
          description: 'Time to get back to work. Start a new focus session when you are ready.',
        });
        resetTimer(true);
      }
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, timeLeft, sessionType, focusDuration, breakDuration, onActivityAdded, toast, resetTimer]);

  useEffect(() => {
    // Reset timer only if it's not active and we are in a focus session
    if (!isActive && sessionType === 'focus') {
      setTimeLeft(focusDuration * 60);
    }
     // Reset break timer
    if (!isActive && sessionType === 'break') {
      setTimeLeft(breakDuration * 60);
    }
  }, [focusDuration, breakDuration, isActive, sessionType]);

  const handleStartPause = () => {
    if (timeLeft === 0 && sessionType === 'break') {
      resetTimer(true);
    } else {
      setIsActive(!isActive);
    }
  };

  const handleResetClick = () => {
    resetTimer(false);
  };

  const currentDuration = sessionType === 'focus' ? focusDuration * 60 : breakDuration * 60;
  const progress = ((currentDuration - timeLeft) / currentDuration) * 100;
  
  const isBreak = sessionType === 'break';

  return (
    <>
      <Card className="relative">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isBreak ? <Coffee /> : <Play />}
            {isBreak ? 'Break Time' : 'Focus Session'}
          </CardTitle>
          <CardDescription>
            {isBreak
              ? `Take a short break to recharge. Your next focus session is in ${formatTime(timeLeft)}.`
              : 'Start a timed session to concentrate on a single task.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-8">
          <div className="relative h-48 w-48">
            <Progress
              value={progress}
              className={`absolute h-full w-full rotate-[-90deg] rounded-full [&>div]:${isBreak ? 'bg-blue-500' : 'bg-primary'}`}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-headline text-5xl font-bold tabular-nums">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button size="lg" onClick={handleStartPause}>
              {isActive ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
              {isActive ? 'Pause' : 'Start'}
            </Button>
            <Button size="lg" variant="outline" onClick={handleResetClick} disabled={!isActive && timeLeft === focusDuration*60}>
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
                Set the duration for your focus and break sessions.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration" className="text-right">
                  Focus (min)
                </Label>
                <Input
                  id="duration"
                  type="number"
                  value={focusDuration}
                  onChange={(e) => setFocusDuration(Math.max(1, Number(e.target.value)))}
                  className="col-span-3"
                  disabled={isActive}
                />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="breakDuration" className="text-right">
                  Break (min)
                </Label>
                <Input
                  id="breakDuration"
                  type="number"
                  value={breakDuration}
                  onChange={(e) => setBreakDuration(Math.max(1, Number(e.target.value)))}
                  className="col-span-3"
                  disabled={isActive}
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
