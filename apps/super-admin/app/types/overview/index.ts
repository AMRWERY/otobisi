export interface StatItem {
  label: string;
  icon: string;
  value: string;
  unit?: string;
  change: string;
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