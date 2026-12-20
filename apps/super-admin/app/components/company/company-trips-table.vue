<template>
  <div
    class="border rounded-2xl shadow-2xs overflow-hidden bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800/90"
  >
    <div
      class="p-5 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between"
    >
      <h2 class="text-sm font-bold text-slate-900 dark:text-white">
        Recent Scheduled Trips
      </h2>
      <nuxt-link-locale
        to="/fleet-routes"
        class="text-xs font-semibold text-[#5D5FEF] hover:underline"
      >
        View all trips
      </nuxt-link-locale>
    </div>

    <VTable
      :columns="columns"
      :rows="trips"
      row-key="id"
      density="comfortable"
      min-width-class="min-w-[720px]"
    >
      <template #cell-tripId="{ row }">
        <span class="font-mono font-bold text-[#5D5FEF]">{{ row.tripId }}</span>
      </template>

      <template #cell-route="{ row }">
        <span class="font-medium text-slate-900 dark:text-slate-100">
          {{ row.route }}
        </span>
      </template>

      <template #cell-departure="{ row }">
        <span class="font-mono text-slate-500 dark:text-slate-400">
          {{ row.departure }}
        </span>
      </template>

      <template #cell-occupancy="{ row }">
        <span class="font-mono font-medium text-slate-800 dark:text-slate-200">
          {{ row.bookedSeats }} / {{ row.totalSeats }} ({{ row.percentage }}%)
        </span>
      </template>

      <template #cell-status="{ row }">
        <span
          class="px-2.5 py-0.5 rounded text-[11px]"
          :class="STATUS_CLASS[row.status as TripStatus]"
        >
          {{ row.status }}
        </span>
      </template>
    </VTable>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "~/types/VTable";
import type { ScheduledTrip, TripStatus } from "~/types/company";

defineProps<{ trips: ScheduledTrip[] }>();

const columns: TableColumn[] = [
  { key: "tripId", label: "Trip ID" },
  { key: "route", label: "Route" },
  { key: "departure", label: "Departure" },
  { key: "occupancy", label: "Occupancy" },
  { key: "status", label: "Status", align: "end" },
];

const STATUS_CLASS: Record<TripStatus, string> = {
  Boarding: "font-bold bg-indigo-500/10 text-[#5D5FEF]",
  "In Transit":
    "font-bold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  Scheduled:
    "font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300",
};
</script>
