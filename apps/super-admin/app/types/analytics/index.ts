export interface RevenueOperator {
  name: string;
  revenue: number;
  /** Bar width, 0–100 */
  percentage: number;
}

export interface CorridorRoute {
  id: number;
  rank: string;
  name: string;
  operatorsCount: number;
  /** Share bar width, 0–100 */
  sharePercentage: number;
  bookings: number;
}

export interface PaymentMethodShare {
  label: string;
  /** Percent of all bookings */
  percentage: number;
  /** Hex color used by the donut slice and legend swatch */
  color: string;
}
