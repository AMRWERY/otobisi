export interface RouteItem {
  id: number;
  from: string;
  to: string;
  road: string;
  regionId: string;
  regionName: string;
  duration: string;
  durationMinutes: number;
  trips: string;
  dailyTripsCount: number;
  price: number;
  operators: string[];
}

export interface Corridor {
  id: string;
  code: string;
  name: string;
  distance: string;
  routesCount: number;
}

export interface OperatorBadge {
  name: string;
  desc: string;
  icon: string;
  iconColor: string;
  bgColor: string;
}

export interface PopularRoute {
  id: number;
  from: string;
  to: string;
  duration: string;
  trips: string;
  price: number;
}