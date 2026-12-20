import type {
  Company,
  CompanyAction,
  CompanyFilterTab,
  CompanyFilterTabItem,
  CompanyStatus,
} from "~/types/company";

const AVATAR_BY_STATUS: Record<CompanyStatus, string> = {
  pending: "bg-amber-500/15 text-amber-500 border border-amber-500/20",
  active: "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20",
  suspended: "bg-red-500/15 text-red-400 border border-red-500/20",
};

export function useCompanies() {
  const activeTab = ref<CompanyFilterTab>("all");
  const searchQuery = ref("");
  const selectedIds = ref<(string | number)[]>([]);

  const filterTabs: CompanyFilterTabItem[] = [
    { id: "all", label: "All", count: 48 },
    { id: "pending", label: "Pending approval", count: 7 },
    { id: "active", label: "Active", count: 38 },
    { id: "suspended", label: "Suspended", count: 3 },
  ];

  // Mock data until the API exists
  const companies = ref<Company[]>([
    { id: 1, name: "Red Sea Express", initials: "RS", avatarClass: AVATAR_BY_STATUS.pending, email: "ops@redseaexpress.eg", activeTrips: 14, totalBookings: 0, status: "pending", joinDate: "May 14, 2025" },
    { id: 2, name: "Delta Coaches", initials: "DC", avatarClass: AVATAR_BY_STATUS.pending, email: "admin@deltacoaches.eg", activeTrips: 8, totalBookings: 0, status: "pending", joinDate: "May 14, 2025" },
    { id: 3, name: "GoBus Egypt", initials: "GB", avatarClass: AVATAR_BY_STATUS.active, email: "partners@gobus.eg", activeTrips: 142, totalBookings: 68420, status: "active", joinDate: "Mar 10, 2023" },
    { id: 4, name: "NileBus Express", initials: "NB", avatarClass: AVATAR_BY_STATUS.active, email: "dispatch@nilebus.eg", activeTrips: 98, totalBookings: 45190, status: "active", joinDate: "Mar 22, 2023" },
    { id: 5, name: "SuperJet", initials: "SJ", avatarClass: AVATAR_BY_STATUS.active, email: "fleet@superjet.eg", activeTrips: 86, totalBookings: 39810, status: "active", joinDate: "Jun 05, 2023" },
    { id: 6, name: "Blue Bus", initials: "BB", avatarClass: AVATAR_BY_STATUS.active, email: "support@bluebus.eg", activeTrips: 64, totalBookings: 24300, status: "active", joinDate: "Sep 18, 2023" },
    { id: 7, name: "Upper Egypt Travel", initials: "UE", avatarClass: AVATAR_BY_STATUS.suspended, email: "info@upperegypt.eg", activeTrips: 0, totalBookings: 12450, status: "suspended", joinDate: "Nov 02, 2023" },
    { id: 8, name: "White Bus", initials: "WB", avatarClass: AVATAR_BY_STATUS.active, email: "ops@whitebus.eg", activeTrips: 41, totalBookings: 15620, status: "active", joinDate: "Feb 14, 2024" },
  ]);

  const filteredCompanies = computed(() => {
    const q = searchQuery.value.trim().toLowerCase();
    return companies.value.filter((company) => {
      if (activeTab.value !== "all" && company.status !== activeTab.value) {
        return false;
      }
      if (q) {
        return (
          company.name.toLowerCase().includes(q) ||
          company.email.toLowerCase().includes(q)
        );
      }
      return true;
    });
  });

  function handleAction(action: CompanyAction, company: Company) {
    if (action === "approve") {
      company.status = "active";
      company.avatarClass = AVATAR_BY_STATUS.active;
    } else if (action === "reject") {
      company.status = "suspended";
      company.avatarClass = AVATAR_BY_STATUS.suspended;
    }
  }

  function handleBulkAction(action: "approve" | "reject") {
    for (const company of companies.value) {
      if (selectedIds.value.includes(company.id)) handleAction(action, company);
    }
    selectedIds.value = [];
  }

  return {
    activeTab,
    searchQuery,
    selectedIds,
    filterTabs,
    companies,
    filteredCompanies,
    handleAction,
    handleBulkAction,
  };
}
