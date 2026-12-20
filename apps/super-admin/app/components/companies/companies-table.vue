<template>
  <div
    class="border rounded-2xl shadow-2xs overflow-hidden bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/90"
  >
    <VTableBulkBar
      :count="selectedIds.length"
      label="Companies Selected"
      @clear="selectedIds = []"
    >
      <VTableBulkAction icon="ph:check-circle-bold" @click="emit('bulk-action', 'approve')">
        Approve
      </VTableBulkAction>
      <VTableBulkAction icon="ph:x-circle-bold" danger @click="emit('bulk-action', 'reject')">
        Reject
      </VTableBulkAction>
    </VTableBulkBar>

    <VTable
      v-model:selected="selectedIds"
      selectable
      :columns="columns"
      :rows="pagedCompanies"
      row-key="id"
      density="comfortable"
      min-width-class="min-w-[960px]"
      empty-icon="ph:buildings-bold"
      empty-title="No companies found"
      empty-description="No companies match the selected filter or search term."
    >
      <template #cell-name="{ row }">
        <div class="flex items-center gap-3">
          <div
            :class="row.avatarClass"
            class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 font-mono shadow-2xs"
          >
            {{ row.initials }}
          </div>
          <span class="font-bold text-xs text-slate-900 dark:text-white">
            {{ row.name }}
          </span>
        </div>
      </template>

      <template #cell-email="{ row }">
        <span class="font-mono text-slate-400 text-[11px]">{{ row.email }}</span>
      </template>

      <template #cell-totalBookings="{ row }">
        {{ row.totalBookings.toLocaleString() }}
      </template>

      <template #cell-status="{ row }">
        <company-status-pill :status="row.status as CompanyStatus" />
      </template>

      <template #cell-joinDate="{ row }">
        <span class="font-mono text-slate-400 text-[11px]">{{ row.joinDate }}</span>
      </template>

      <template #cell-actions="{ row }">
        <VDropdownMenu :items="actionItems(row as Company)" align="right">
          <template #trigger>
            <VButton
              variant="ghost"
              size="xs"
              rounded="lg"
              icon="ph:dots-three-vertical-bold"
              :aria-label="`Actions for ${row.name}`"
            />
          </template>
        </VDropdownMenu>
      </template>
    </VTable>

    <VPagination
      v-model="currentPage"
      v-model:page-size="perPage"
      :page-size-options="PER_PAGE_OPTIONS"
      :total="companies.length"
      item-label="companies"
      show-summary
      :active-class="PAGINATION_ACTIVE_CLASS"
      class="px-4 py-3 bg-slate-50/50 dark:bg-slate-900/30"
    />
  </div>
</template>

<script setup lang="ts">
import type { DropdownItem } from "~/types/VDropdownMenu";
import type { TableColumn } from "~/types/VTable";
import type { Company, CompanyAction, CompanyStatus } from "~/types/company";

const props = defineProps<{
  /** Already filtered companies; this component paginates them */
  companies: Company[];
}>();

const emit = defineEmits<{
  (e: "action", action: CompanyAction, company: Company): void;
  (e: "bulk-action", action: "approve" | "reject"): void;
}>();

/** Ids of the checked companies (kept across pages) */
const selectedIds = defineModel<(string | number)[]>("selectedIds", {
  required: true,
});

const PER_PAGE_OPTIONS = [5, 10, 20];
const PAGINATION_ACTIVE_CLASS =
  "bg-[#5D5FEF] hover:bg-[#4E50E6] text-white font-bold shadow-xs";

const columns: TableColumn[] = [
  { key: "name", label: "Company" },
  { key: "email", label: "Contact Email" },
  { key: "activeTrips", label: "Active Trips", mono: true },
  { key: "totalBookings", label: "Total Bookings", mono: true },
  { key: "status", label: "Status" },
  { key: "joinDate", label: "Join Date" },
  { key: "actions", label: "Actions", align: "center", headerClass: "pe-4", cellClass: "pe-4" },
];

function actionItems(company: Company): DropdownItem[] {
  const items: DropdownItem[] = [
    {
      type: "link",
      label: "View details",
      to: `/companies/${company.slug}`,
      icon: "ph:eye-bold",
      iconClass: "text-slate-400",
    },
  ];
  if (company.status !== "active") {
    items.push({
      type: "button",
      label: "Approve company",
      icon: "ph:check-circle-bold",
      iconClass: "text-[#5D5FEF]",
      onClick: () => emit("action", "approve", company),
    });
  }
  if (company.status !== "suspended") {
    items.push(
      { type: "divider" },
      {
        type: "button",
        label: "Reject application",
        icon: "ph:x-circle-bold",
        iconClass: "text-rose-600",
        danger: true,
        onClick: () => emit("action", "reject", company),
      },
    );
  }
  return items;
}

// ── Pagination ──────────────────────────────────────────
const currentPage = ref(1);
const perPage = ref(PER_PAGE_OPTIONS[0]!);

// Filtering or searching changes the list, so start again from page 1
watch(
  () => props.companies.length,
  () => (currentPage.value = 1),
);

const pagedCompanies = computed(() =>
  props.companies.slice(
    (currentPage.value - 1) * perPage.value,
    currentPage.value * perPage.value,
  ),
);
</script>
