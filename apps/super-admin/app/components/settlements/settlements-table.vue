<template>
  <div
    class="rounded-2xl border shadow-2xs overflow-hidden bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div
      class="p-4 sm:p-5 pb-3 border-b flex items-center gap-2.5 border-slate-100 dark:border-slate-800"
    >
      <h2 class="text-sm font-bold text-slate-900 dark:text-white">
        Operator Settlements
      </h2>
      <span
        class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-500/10 text-slate-400"
      >
        {{ rows.length }} shown
      </span>
    </div>

    <VTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      density="comfortable"
      min-width-class="min-w-[640px]"
      :row-class="'cursor-pointer'"
      @row-click="(row) => emit('configure', row as OperatorSettlement)"
    >
      <template #cell-name="{ row }">
        <div class="flex items-center gap-3 font-sans">
          <div
            :class="row.avatarClass"
            class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 font-mono shadow-2xs"
          >
            {{ row.initials }}
          </div>
          <span class="font-bold text-xs text-slate-900 dark:text-white">
            {{ row.name }}
          </span>
        </div>
      </template>

      <template #cell-bookingsCount="{ row }">
        {{ row.bookingsCount.toLocaleString() }}
      </template>

      <template #cell-grossRevenue="{ row }">
        <span class="font-semibold text-slate-800 dark:text-slate-200">
          {{ formatMoney(row.grossRevenue) }}
        </span>
      </template>

      <template #cell-commissionRate="{ row }">
        <VButton
          variant="unstyled"
          :custom-class="[
            'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors font-mono',
            row.isCustom
              ? 'bg-indigo-500/15 text-[#5D5FEF] border-indigo-500/25 hover:bg-indigo-500/25'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200 dark:bg-slate-800/70 dark:text-slate-400 dark:border-slate-700 dark:hover:border-slate-500',
          ]"
          @click.stop="emit('configure', row as OperatorSettlement)"
        >
          {{ row.commissionRate }}% ({{ row.isCustom ? "Custom" : "Default" }})
        </VButton>
      </template>
    </VTable>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "~/types/VTable";
import type { OperatorSettlement } from "~/types/settlements";

defineProps<{ rows: OperatorSettlement[] }>();

const emit = defineEmits<{
  (e: "configure", operator: OperatorSettlement): void;
}>();

const columns: TableColumn[] = [
  { key: "name", label: "Company Name" },
  { key: "bookingsCount", label: "Bookings Count", align: "center", mono: true },
  { key: "grossRevenue", label: "Gross Revenue (EGP)", align: "center", mono: true },
  { key: "commissionRate", label: "Platform Commission (%)", align: "end" },
];

const formatMoney = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
</script>
