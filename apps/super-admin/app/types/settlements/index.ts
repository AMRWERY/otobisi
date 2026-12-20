export interface OperatorSettlement {
  id: number;
  name: string;
  initials: string;
  avatarClass: string;
  bookingsCount: number;
  grossRevenue: number;
  /** Percent of gross taken by the platform */
  commissionRate: number;
  /** True when a negotiated rate overrides the platform default */
  isCustom: boolean;
}
