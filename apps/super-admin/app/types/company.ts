export type CompanyStatus = "pending" | "active" | "suspended";

export type CompanyFilterTab = "all" | CompanyStatus;

export type CompanyAction = "view" | "approve" | "reject";

export interface Company {
  id: number;
  /** URL segment, e.g. "gobus-egypt" */
  slug: string;
  name: string;
  initials: string;
  avatarClass: string;
  email: string;
  activeTrips: number;
  totalBookings: number;
  status: CompanyStatus;
  joinDate: string;
}

export interface CompanyFilterTabItem {
  id: CompanyFilterTab;
  label: string;
  count: number;
}

export type PayoutStatus = "Pending" | "Paid";

export interface PayoutRecord {
  id: number;
  period: string;
  grossVolume: number;
  fee: number;
  netPayout: number;
  status: PayoutStatus;
}

export type TripStatus = "Boarding" | "In Transit" | "Scheduled";

export interface ScheduledTrip {
  id: number;
  tripId: string;
  route: string;
  departure: string;
  bookedSeats: number;
  totalSeats: number;
  percentage: number;
  status: TripStatus;
}

export type CompanyDetailsTab = "overview" | "trips" | "bookings" | "payouts";
