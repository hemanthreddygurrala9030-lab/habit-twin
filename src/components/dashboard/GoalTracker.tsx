'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { LoggedActivity } from '@/lib/types';
import { useMemo, useState } from 'react';
import { Alert, AlertDescription } from '../ui/alert';
import { Flame, ShieldCheck, Siren, Edit, Check, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface GoalTrackerProps {
  activities: LoggedActivity[];
  goals: { productive: number; distracting: number };
  setGoals: (goals: { productive: number; distracting: number }) => void;
}

export function GoalTracker({ activities, goals, setGoals }: GoalTrackerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedGoals, setEditedGoals] = useState(goals);

  const dailyTotals = useMemo(() => {
    return activities.reduce(
      (acc, activity) => {
        if (new Date(activity.timestamp).toDateString() === new Date().toDateString()) {
          if (activity.category === 'productive') {
            acc.productive += activity.duration;
          } else if (activity.category === 'distracting') {
            acc.distracting += activity.duration;
          }
        }
        return acc;
      },
      { productive: 0, distracting: 0 }
    );
  }, [activities]);

  const handleSave = () => {
    setGoals(editedGoals);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedGoals(goals);
    setIsEditing(false);
  };

  const productiveProgress = Math.min((dailyTotals.productive / goals.productive) * 100, 100);
  const distractingProgress = Math.min((dailyTotals.distracting / goals.distracting) * 100, 100);
  
  const distractingTimeExceeded = dailyTotals.distracting > goals.distracting;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Daily Goal Tracker</CardTitle>
            <CardDescription>Your progress towards today's digital habit goals.</CardDescription>
        </div>
        {!isEditing && (
            <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)}>
                <Edit className="h-4 w-4" />
                <span className="sr-only">Edit Goals</span>
            </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {isEditing ? (
            <div className='space-y-4'>
                <div className='flex items-center gap-2'>
                    <Label htmlFor="productiveGoal" className='w-24'>Productive</Label>
                    <Input id="productiveGoal" type="number" value={editedGoals.productive} onChange={(e) => setEditedGoals(prev => ({...prev, productive: parseInt(e.target.value, 10) || 0}))} />
                </div>
                 <div className='flex items-center gap-2'>
                    <Label htmlFor="distractingGoal" className='w-24'>Distracting</Label>
                    <Input id="distractingGoal" type="number" value={editedGoals.distracting} onChange={(e) => setEditedGoals(prev => ({...prev, distracting: parseInt(e.target.value, 10) || 0}))} />
                </div>
                <div className='flex justify-end gap-2'>
                    <Button variant="ghost" size="icon" onClick={handleCancel}><X className="h-4 w-4"/></Button>
                    <Button size="icon" onClick={handleSave}><Check className="h-4 w-4"/></Button>
                </div>
            </div>
        ) : (
            <>
                <div>
                    <div className="mb-1 flex justify-between">
                        <span className="text-sm font-medium flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-green-500" />Productive Time</span>
                        <span className="text-sm text-muted-foreground">
                        {dailyTotals.productive} / {goals.productive} min
                        </span>
                    </div>
                    <Progress value={productiveProgress} aria-label="Productive time progress" />
                </div>
                <div>
                    <div className="mb-1 flex justify-between">
                        <span className="text-sm font-medium flex items-center gap-2"><Flame className="h-4 w-4 text-red-500" />Distracting Time</span>
                        <span className="text-sm text-muted-foreground">
                        {dailyTotals.distracting} / {goals.distracting} min
                        </span>
                    </div>
                    <Progress value={distractingProgress} className="[&>div]:bg-destructive" aria-label="Distracting time progress" />
                </div>
            </>
        )}
      </CardContent>
      {!isEditing && (
        <CardFooter>
            {distractingTimeExceeded && (
                <Alert variant="destructive">
                    <Siren className="h-4 w-4" />
                    <AlertDescription>
                        You've exceeded your daily limit for distracting activities. Consider taking a break!
                    </AlertDescription>
                </Alert>
            )}
        </CardFooter>
      )}
    </Card>
  );
}

function Label(props: React.LabelHTMLAttributes<HTMLLabelElement>) {
    return <label {...props} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" />;
}
