import type {
  CorridorRoute,
  PaymentMethodShare,
  RevenueOperator,
} from "~/types/analytics";

export function useAnalytics() {
  // Mock data until the API exists
  const companiesByRevenue: RevenueOperator[] = [
    { name: "GoBus Egypt", revenue: 14220500, percentage: 95 },
    { name: "NileBus Express", revenue: 9840200, percentage: 70 },
    { name: "SuperJet", revenue: 7610000, percentage: 55 },
    { name: "Blue Bus", revenue: 5190800, percentage: 38 },
    { name: "White Bus", revenue: 3412900, percentage: 25 },
    { name: "Upper Egypt Travel", revenue: 2576000, percentage: 18 },
  ];

  const topRoutes: CorridorRoute[] = [
    { id: 1, rank: "01", name: "Cairo → Alexandria", operatorsCount: 12, sharePercentage: 90, bookings: 52410 },
    { id: 2, rank: "02", name: "Cairo → Hurghada", operatorsCount: 9, sharePercentage: 66, bookings: 38190 },
    { id: 3, rank: "03", name: "Cairo → Sharm El Sheikh", operatorsCount: 8, sharePercentage: 51, bookings: 29840 },
    { id: 4, rank: "04", name: "Alexandria → Dahab", operatorsCount: 5, sharePercentage: 32, bookings: 18420 },
    { id: 5, rank: "05", name: "Cairo → Luxor", operatorsCount: 6, sharePercentage: 26, bookings: 14960 },
  ];

  const paymentMethods: PaymentMethodShare[] = [
    { label: "Credit / Debit Card", percentage: 44.2, color: "#5D5FEF" },
    { label: "Fawry", percentage: 28.5, color: "#F59E0B" },
    { label: "Vodafone Cash", percentage: 19.8, color: "#F43F5E" },
    { label: "Corporate / Wallet", percentage: 7.5, color: "#64748B" },
  ];

  const totalRevenue = companiesByRevenue.reduce((sum, op) => sum + op.revenue, 0);

  return { companiesByRevenue, topRoutes, paymentMethods, totalRevenue };
}
