'use client';

import { useState } from 'react';
import type { LoggedActivity } from '@/lib/types';
import ActivityLogger from '@/components/dashboard/ActivityLogger';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { GoalTracker } from '@/components/dashboard/GoalTracker';
import { InsightsPanel } from '@/components/dashboard/InsightsPanel';
import { RecentActivities } from '@/components/dashboard/RecentActivities';

const sampleActivities: LoggedActivity[] = [
    { id: '1', name: 'Wrote project proposal', platform: 'Google Docs', duration: 120, category: 'productive', timestamp: new Date(Date.now() - 86400000 * 2) },
    { id: '2', name: 'Scrolled Instagram feed', platform: 'Instagram', duration: 45, category: 'distracting', timestamp: new Date(Date.now() - 86400000 * 2) },
    { id: '3', name: 'Watched React tutorial', platform: 'YouTube', duration: 60, category: 'productive', timestamp: new Date(Date.now() - 86400000 * 1) },
    { id: '4', name: 'Team meeting', platform: 'Slack', duration: 30, category: 'productive', timestamp: new Date(Date.now() - 86400000 * 1) },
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
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          <DashboardCharts activities={activities} />
        </div>
        <RecentActivities activities={activities} />
      </div>
      <div className="grid auto-rows-max items-start gap-4 md:gap-8">
        <ActivityLogger onActivityAdded={addActivity} />
        <GoalTracker activities={activities} goals={goals} setGoals={setGoals} />
        <InsightsPanel activities={activities} goals={goals} />
      </div>
    </div>
  );
}
