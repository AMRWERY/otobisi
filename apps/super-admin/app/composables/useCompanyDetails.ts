import type {
  CompanyDetailsTab,
  PayoutRecord,
  ScheduledTrip,
} from "~/types/company";

export const COMPANY_DETAILS_TABS: { key: CompanyDetailsTab; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "trips", label: "Trips" },
  { key: "bookings", label: "Bookings" },
  { key: "payouts", label: "Payouts" },
];

export function useCompanyDetails(initiallySuspended = false) {
  const isSuspended = ref(initiallySuspended);
  const activeTab = ref<CompanyDetailsTab>("overview");

  // Mock data until the API exists
  const payouts = ref<PayoutRecord[]>([
    { id: 1, period: "May 01 – May 15, 2025", grossVolume: 7140200, fee: 571216, netPayout: 6568984, status: "Pending" },
    { id: 2, period: "Apr 16 – Apr 30, 2025", grossVolume: 7080300, fee: 566424, netPayout: 6513876, status: "Paid" },
    { id: 3, period: "Apr 01 – Apr 15, 2025", grossVolume: 6495000, fee: 519600, netPayout: 5975400, status: "Paid" },
  ]);

  const recentTrips: ScheduledTrip[] = [
    { id: 1, tripId: "#TRP-88412", route: "Cairo (Tahrir) → Alexandria (Moharam Bek)", departure: "Today, 14:30", bookedSeats: 44, totalSeats: 48, percentage: 91.7, status: "Boarding" },
    { id: 2, tripId: "#TRP-88409", route: "Cairo (Nasr City) → Hurghada", departure: "Today, 13:00", bookedSeats: 48, totalSeats: 48, percentage: 100, status: "In Transit" },
    { id: 3, tripId: "#TRP-88395", route: "Alexandria → Sharm El-Sheikh", departure: "Today, 16:00", bookedSeats: 39, totalSeats: 48, percentage: 81.3, status: "Scheduled" },
    { id: 4, tripId: "#TRP-88381", route: "Cairo (Giza) → Luxor", departure: "Today, 19:30", bookedSeats: 42, totalSeats: 48, percentage: 87.5, status: "Scheduled" },
  ];

  function toggleSuspend() {
    isSuspended.value = !isSuspended.value;
  }

  function markPaid(payout: PayoutRecord) {
    payout.status = "Paid";
  }

  return {
    isSuspended,
    activeTab,
    payouts,
    recentTrips,
    toggleSuspend,
    markPaid,
  };
}
