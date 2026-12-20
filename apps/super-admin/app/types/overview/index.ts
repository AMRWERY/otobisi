export interface StatItem {
  label: string;
  icon: string;
  value: string;
  unit?: string;
  /** Percent change, shown as a trend badge */
  delta?: number;
  /** Context text next to the badge, e.g. "+4 this month" */
  footer?: string;
}

export interface ActivityItem {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: string;
  iconColor: string;
  badgeBg: string;
}

export interface TopCompany {
  rank: number;
  name: string;
  revenue: number;
  percentage: number;
}