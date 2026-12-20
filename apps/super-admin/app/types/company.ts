export type CompanyStatus = "pending" | "active" | "suspended";

export type CompanyFilterTab = "all" | CompanyStatus;

export type CompanyAction = "view" | "approve" | "reject";

export interface Company {
  id: number;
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
