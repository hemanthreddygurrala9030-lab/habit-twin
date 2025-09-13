'use server';

import { chat } from '@/ai/flows/chat';
import { categorizeActivity } from '@/ai/flows/categorize-digital-activities';
import { generatePersonalizedInsights } from '@/ai/flows/generate-personalized-insights';
import type { LoggedActivity } from '@/lib/types';

export async function getChatbotResponse(message: string): Promise<string> {
  const result = await chat({ message });
  return result.response;
}

export async function categorizeNewActivity(activity: {
  name: string;
  platform: string;
  duration: number;
}): Promise<LoggedActivity> {
  const result = await categorizeActivity({ activity: activity.name, platform: activity.platform });
  const newActivity: LoggedActivity = {
    id: crypto.randomUUID(),
    name: activity.name,
    platform: activity.platform,
    duration: activity.duration,
    category: result.category,
    timestamp: new Date(),
  };
  return newActivity;
}

export async function getInsights(activities: LoggedActivity[], goals: string): Promise<string> {
  if (activities.length === 0) {
    return 'Not enough data to generate insights. Start by logging your digital activities.';
  }
  const digitalFootprintAnalysis = `User has logged ${
    activities.length
  } activities. Recent activities include: ${activities
    .slice(0, 5)
    .map(a => `${a.name} on ${a.platform} for ${a.duration} mins`)
    .join(', ')}.`;

  const activityCategorization = JSON.stringify(
    activities.map(a => ({ activity: a.name, category: a.category, duration: a.duration }))
  );

  const totalTime = activities.reduce((acc, a) => acc + a.duration, 0);

  const timeAllocation = activities.reduce(
    (acc, a) => {
      acc[a.category] = (acc[a.category] || 0) + a.duration;
      return acc;
    },
    {} as Record<string, number>
  );

  const timeAllocationVisualization =
    totalTime > 0
      ? `Total time: ${totalTime} mins. Breakdown: ${Object.entries(timeAllocation)
          .map(([cat, dur]) => `${cat}: ${((dur / totalTime) * 100).toFixed(1)}%`)
          .join(', ')}.`
      : 'No time logged.';

  const result = await generatePersonalizedInsights({
    digitalFootprintAnalysis,
    activityCategorization,
    timeAllocationVisualization,
    userGoals: goals,
  });

  return result.insights;
}
