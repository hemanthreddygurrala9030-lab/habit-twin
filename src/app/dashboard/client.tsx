'use client';

import { useState } from 'react';
import type { LoggedActivity } from '@/lib/types';
import ActivityLogger from '@/components/dashboard/ActivityLogger';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { GoalTracker } from '@/components/dashboard/GoalTracker';
import { InsightsPanel } from '@/components/dashboard/InsightsPanel';
import { RecentActivities } from '@/components/dashboard/RecentActivities';
import { FocusSession } from '@/components/dashboard/FocusSession';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const sampleActivities: LoggedActivity[] = [
    { id: '1', name: 'Wrote project proposal', platform: 'Google Docs', duration: 120, category: 'productive', timestamp: new Date(Date.now() - 86400000 * 2) },
    { id: '2', name: 'Scrolled Instagram feed', platform: 'Instagram', duration: 45, category: 'distracting', timestamp: new Date(Date.now() - 86400000 * 2) },
    { id: '3', name: 'Watched React tutorial', platform: 'YouTube', duration: 60, category: 'productive', timestamp: new Date(Date.now() - 86400000 * 1) },
    { id: '4', name: 'Team meeting', platform: 'Slack', duration: 30, category: 'productive', timestamp: new Date() },
    { id: '5', name: 'Played a mobile game', platform: 'Mobile Game', duration: 25, category: 'distracting', timestamp: new Date() },
    { id: '6', name: 'Listened to a podcast', platform: 'Spotify', duration: 40, category: 'neutral', timestamp: new Date() },
];

export default function DashboardClient() {
  const [activities, setActivities] = useState<LoggedActivity[]>(sampleActivities);
  const [goals, setGoals] = useState({ productive: 240, distracting: 60 }); // in minutes per day

  const addActivity = (activity: LoggedActivity) => {
    setActivities(prev => [activity, ...prev]);
  };

  return (
    <Tabs defaultValue="overview" className="flex-1">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activities">Activities</TabsTrigger>
        <TabsTrigger value="focus">Focus</TabsTrigger>
        <TabsTrigger value="insights">Goals & Insights</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-4">
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
            <DashboardCharts activities={activities} />
            <RecentActivities activities={activities} />
        </div>
      </TabsContent>
      <TabsContent value="activities" className="mt-4">
        <div className="grid gap-4 md:gap-8">
            <ActivityLogger onActivityAdded={addActivity} />
        </div>
      </TabsContent>
      <TabsContent value="focus" className="mt-4">
        <div className="grid gap-4 md:gap-8">
          <FocusSession onActivityAdded={addActivity} />
        </div>
      </TabsContent>
      <TabsContent value="insights" className="mt-4">
        <div className="grid gap-4 md:gap-8">
            <GoalTracker activities={activities} goals={goals} onGoalsChange={setGoals} />
            <InsightsPanel activities={activities} goals={goals} />
        </div>
      </TabsContent>
    </Tabs>
  );
}
