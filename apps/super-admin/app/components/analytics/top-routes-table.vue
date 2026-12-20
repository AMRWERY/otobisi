<template>
  <div
    class="rounded-2xl border shadow-2xs overflow-hidden bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div class="p-5 pb-3">
      <div class="flex items-center justify-between mb-1">
        <h3 class="font-bold text-sm text-slate-900 dark:text-white">
          Top Routes Platform-Wide
        </h3>
        <span class="text-[11px] font-mono text-slate-400"
          >Top 5 Corridors</span
        >
      </div>
      <p class="text-xs text-slate-400">
        Highest volume intercity corridors by confirmed bookings
      </p>
    </div>

    <VTable
      :columns="columns"
      :rows="routes"
      row-key="id"
      density="comfortable"
      min-width-class="min-w-[560px]"
    >
      <template #cell-rank="{ row }">
        <span class="text-slate-400">{{ row.rank }}</span>
      </template>

      <template #cell-name="{ row }">
        <span class="font-bold text-slate-900 dark:text-slate-200">
          {{ row.name }}
        </span>
      </template>

      <template #cell-operatorsCount="{ row }">
        <span
          class="px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
        >
          {{ row.operatorsCount }} operators
        </span>
      </template>

      <template #cell-sharePercentage="{ row }">
        <div
          class="w-24 h-1.5 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800"
        >
          <div
            class="h-full rounded-full bg-[#5D5FEF]"
            :style="{ width: row.sharePercentage + '%' }"
          ></div>
        </div>
      </template>

      <template #cell-bookings="{ row }">
        <span class="font-bold text-slate-900 dark:text-white">
          {{ row.bookings.toLocaleString() }}
        </span>
      </template>
    </VTable>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "~/types/VTable";
import type { CorridorRoute } from "~/types/analytics";

defineProps<{ routes: CorridorRoute[] }>();

const columns: TableColumn[] = [
  { key: "rank", label: "#", headerClass: "w-10" },
  { key: "name", label: "Corridor" },
  { key: "operatorsCount", label: "Operators" },
  { key: "sharePercentage", label: "Share", headerClass: "w-28" },
  { key: "bookings", label: "Bookings", align: "end", mono: true },
];
</script>