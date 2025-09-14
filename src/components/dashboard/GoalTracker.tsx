'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { LoggedActivity } from '@/lib/types';
import { useMemo } from 'react';
import { Alert, AlertDescription } from '../ui/alert';
import { Flame, ShieldCheck, Siren } from 'lucide-react';

interface GoalTrackerProps {
  activities: LoggedActivity[];
  goals: { productive: number; distracting: number };
}

export function GoalTracker({ activities, goals }: GoalTrackerProps) {
  const dailyTotals = useMemo(() => {
    return activities.reduce(
      (acc, activity) => {
        const activityDate = new Date(activity.timestamp);
        const today = new Date();
        if (
          activityDate.getFullYear() === today.getFullYear() &&
          activityDate.getMonth() === today.getMonth() &&
          activityDate.getDate() === today.getDate()
        ) {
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


  const productiveProgress = goals.productive > 0 ? Math.min((dailyTotals.productive / goals.productive) * 100, 100) : 0;
  const distractingProgress = goals.distracting > 0 ? Math.min((dailyTotals.distracting / goals.distracting) * 100, 100) : 0;
  
  const distractingTimeExceeded = dailyTotals.distracting > goals.distracting;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Goal Tracker</CardTitle>
        <CardDescription>Your progress towards today's digital habit goals.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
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
      </CardContent>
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
    </Card>
  );
}
