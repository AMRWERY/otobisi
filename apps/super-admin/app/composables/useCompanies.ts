import type {
  Company,
  CompanyAction,
  CompanyFilterTab,
  CompanyFilterTabItem,
} from "~/types/company";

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

  const companies = ref<Company[]>(
    COMPANIES_MOCK.map((company) => ({ ...company, slug: slugify(company.name) })),
  );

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
      company.avatarClass = COMPANY_AVATAR_BY_STATUS.active;
    } else if (action === "reject") {
      company.status = "suspended";
      company.avatarClass = COMPANY_AVATAR_BY_STATUS.suspended;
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
