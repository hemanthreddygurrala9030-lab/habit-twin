'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { LoggedActivity } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { useEffect, useState } from 'react';

const categoryVariantMap: Record<LoggedActivity['category'], "default" | "secondary" | "destructive"> = {
    productive: "default",
    neutral: "secondary",
    distracting: "destructive",
};

export function RecentActivities({ activities }: { activities: LoggedActivity[] }) {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    const recentActivities = activities.slice(0, 7);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
        <CardDescription>A log of your most recently tracked digital activities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Activity</TableHead>
              <TableHead className="hidden sm:table-cell">Category</TableHead>
              <TableHead className="hidden sm:table-cell">Time</TableHead>
              <TableHead className="text-right">Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentActivities.length > 0 ? recentActivities.map(activity => (
                <TableRow key={activity.id}>
                    <TableCell>
                        <div className="font-medium">{activity.name}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">{activity.platform}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                        <Badge variant={categoryVariantMap[activity.category]} className="capitalize">{activity.category}</Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                        {isClient ? formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true }) : '...'}
                    </TableCell>
                    <TableCell className="text-right">{activity.duration} min</TableCell>
                </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No activities logged yet.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
