export type ActivityCategory = 'productive' | 'neutral' | 'distracting';

export interface LoggedActivity {
  id: string;
  name: string;
  platform: string;
  duration: number; // in minutes
  category: ActivityCategory;
  timestamp: Date;
}
