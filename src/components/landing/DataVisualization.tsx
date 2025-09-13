'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const timeAllocationData = [
  { activity: 'Work Tools', time: 45, fill: 'var(--color-work)' },
  { activity: 'Social Media', time: 25, fill: 'var(--color-social)' },
  { activity: 'Entertainment', time: 20, fill: 'var(--color-entertainment)' },
  { activity: 'Learning', time: 10, fill: 'var(--color-learning)' },
];

const weeklyTrendsData = [
  { day: 'Mon', productive: 6, distracting: 2 },
  { day: 'Tue', productive: 7, distracting: 1.5 },
  { day: 'Wed', productive: 5, distracting: 3 },
  { day: 'Thu', productive: 8, distracting: 1 },
  { day: 'Fri', productive: 6, distracting: 4 },
  { day: 'Sat', productive: 2, distracting: 5 },
  { day: 'Sun', productive: 3, distracting: 3.5 },
];

const chartConfigTime = {
  time: {
    label: 'Time (in %)',
  },
  work: {
    label: 'Work Tools',
    color: 'hsl(var(--chart-1))',
  },
  social: {
    label: 'Social Media',
    color: 'hsl(var(--chart-2))',
  },
  entertainment: {
    label: 'Entertainment',
    color: 'hsl(var(--chart-3))',
  },
  learning: {
    label: 'Learning',
    color: 'hsl(var(--chart-4))',
  },
};

const chartConfigTrends = {
    productive: {
      label: 'Productive',
      color: 'hsl(var(--chart-1))',
    },
    distracting: {
      label: 'Distracting',
      color: 'hsl(var(--chart-2))',
    },
  };

export function DataVisualization() {
  return (
    <section id="visualizations" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-4xl px-4 text-center md:px-6">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          See Exactly Where Your Time Goes
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl">
          Our intuitive visualizations make it easy to understand your habits and make a change.
        </p>
      </div>
      <div className="mt-12 flex justify-center">
        <Carousel className="w-full max-w-xs sm:max-w-xl lg:max-w-2xl" opts={{ loop: true }}>
          <CarouselContent>
            <CarouselItem>
              <div className="p-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Time Allocation</CardTitle>
                    <CardDescription>Percentage of time spent on different activities.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfigTime} className="mx-auto aspect-square h-[250px]">
                      <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="time" hideLabel />} />
                        <Pie data={timeAllocationData} dataKey="time" labelLine={false} nameKey="activity" />
                      </PieChart>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="p-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Trends</CardTitle>
                    <CardDescription>Productive vs. distracting hours by day.</CardDescription>
                  </CardHeader>
                  <CardContent>
                  <ChartContainer config={chartConfigTrends} className="h-[250px] w-full">
                      <BarChart accessibilityLayer data={weeklyTrendsData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                          dataKey="day"
                          tickLine={false}
                          tickMargin={10}
                          axisLine={false}
                          tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="productive" fill="var(--color-productive)" radius={4} />
                        <Bar dataKey="distracting" fill="var(--color-distracting)" radius={4} />
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
