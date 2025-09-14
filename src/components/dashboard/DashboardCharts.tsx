'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LoggedActivity } from '@/lib/types';
import { useMemo } from 'react';
import { Pie, PieChart, ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Bar } from 'recharts';

const chartConfigTime = {
  time: {
    label: 'Time',
  },
  productive: {
    label: 'Productive',
    color: 'hsl(var(--chart-1))',
  },
  neutral: {
    label: 'Neutral',
    color: 'hsl(var(--chart-4))',
  },
  distracting: {
    label: 'Distracting',
    color: 'hsl(var(--chart-2))',
  },
};

const weeklyTrendsData = [
    { day: 'Mon', productive: 6, distracting: 2 },
    { day: 'Tue', productive: 7, distracting: 1.5 },
    { day: 'Wed', productive: 5, distracting: 3 },
    { day: 'Thu', productive: 8, distracting: 1 },
    { day: 'Fri', productive: 6, distracting: 4 },
    { day: 'Sat', productive: 2, distracting: 5 },
    { day: 'Sun', productive: 3, distracting: 3.5 },
  ];

export function DashboardCharts({ activities }: { activities: LoggedActivity[] }) {
  const timeAllocationData = useMemo(() => {
    const data = activities.reduce(
      (acc, activity) => {
        acc[activity.category] += activity.duration;
        return acc;
      },
      { productive: 0, neutral: 0, distracting: 0 }
    );
    return [
      { category: 'productive', time: data.productive, fill: 'var(--color-productive)' },
      { category: 'neutral', time: data.neutral, fill: 'var(--color-neutral)' },
      { category: 'distracting', time: data.distracting, fill: 'var(--color-distracting)' },
    ].filter(d => d.time > 0);
  }, [activities]);

  const totalTime = useMemo(() => timeAllocationData.reduce((acc, curr) => acc + curr.time, 0), [timeAllocationData]);

  return (
    <>
      <Card className="sm:col-span-2">
        <CardHeader>
          <CardTitle>Today's Time Allocation</CardTitle>
          <CardDescription>A breakdown of your logged activities for today.</CardDescription>
        </CardHeader>
        <CardContent className="pb-4">
          <ChartContainer config={chartConfigTime} className="mx-auto aspect-square max-h-[250px]">
            {totalTime > 0 ? (
                <PieChart>
                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                    <Pie
                    data={timeAllocationData}
                    dataKey="time"
                    nameKey="category"
                    innerRadius={60}
                    strokeWidth={5}
                    labelLine={false}
                    label={({
                        payload,
                        cornerRadius,
                        ...props
                      }) => {
                        const { category, time } = payload;
                        return (
                          <text
                            {...props}
                            className="fill-foreground text-sm"
                            textAnchor={props.textAnchor}
                          >
                           {category} ({((time / totalTime) * 100).toFixed(0)}%)
                          </text>
                        );
                      }}
                    />
                </PieChart>
            ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    No activities logged today.
                </div>
            )}
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="sm:col-span-2">
      <CardHeader>
        <CardTitle>Weekly Trends</CardTitle>
        <CardDescription>Productive vs. distracting hours (sample data).</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfigTime} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={weeklyTrendsData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="day"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                />
                <YAxis unit="h" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="productive" fill="var(--color-productive)" radius={4} />
                <Bar dataKey="distracting" fill="var(--color-distracting)" radius={4} />
            </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
}
