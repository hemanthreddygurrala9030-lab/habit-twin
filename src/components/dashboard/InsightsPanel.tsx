'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getInsights } from '@/app/actions';
import { LoggedActivity } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, Loader2 } from 'lucide-react';
import { Textarea } from '../ui/textarea';

interface InsightsPanelProps {
  activities: LoggedActivity[];
  goals: { productive: number; distracting: number };
}

export function InsightsPanel({ activities, goals }: InsightsPanelProps) {
  const [insights, setInsights] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setInsights('');
    try {
      const userGoals = `User wants to achieve ${goals.productive} minutes of productive time and stay under ${goals.distracting} minutes of distracting time per day.`;
      const result = await getInsights(activities, userGoals);
      setInsights(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate insights. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          Personalized Insights
        </CardTitle>
        <CardDescription>
          Use AI to analyze your habits and get personalized recommendations for improvement.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {insights ? (
          <div className="prose prose-sm max-w-none rounded-md border bg-secondary p-3 text-sm text-secondary-foreground">
            {insights}
          </div>
        ) : (
          <div className="flex h-24 items-center justify-center rounded-md border border-dashed bg-secondary/50">
            <p className="text-sm text-muted-foreground">{isLoading ? "Generating insights..." : "Click below to generate insights"}</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateInsights} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            'Generate Insights'
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
