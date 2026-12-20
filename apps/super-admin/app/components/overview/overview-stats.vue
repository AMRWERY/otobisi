<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <VStatCard
      v-for="stat in stats"
      :key="stat.label"
      :label="stat.label"
      :icon="stat.icon"
      :value="stat.value"
      :unit="stat.unit"
      :delta="stat.delta"
      :footer="stat.footer"
    />

    <!-- Pending Approvals (Warning Card) -->
    <div
      class="p-4 rounded-lg border shadow-xs flex flex-col justify-between bg-white dark:bg-[#151722] border-amber-300 dark:border-amber-500/40 ring-1 ring-amber-400/20 dark:ring-0"
    >
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-amber-600 dark:text-amber-400"
          >Pending company approvals</span
        >
        <Icon name="ph:folder-user-bold" class="w-4 h-4 text-amber-500" />
      </div>
      <div class="flex items-baseline justify-between mt-3">
        <span
          class="text-3xl font-extrabold font-mono text-amber-600 dark:text-amber-400"
          >7</span
        >
        <VButton
          variant="unstyled"
          custom-class="inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 transition-colors"
        >
          Action required
        </VButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StatItem } from "~/types/overview";

const stats: StatItem[] = [
  {
    label: "Total companies",
    icon: "ph:bus",
    value: "48",
    footer: "+4 this month",
  },
  {
    label: "Total bookings (this month)",
    icon: "ph:ticket",
    value: "184,920",
    delta: 16.2,
    footer: "vs last month",
  },
  {
    label: "Platform revenue (this month)",
    icon: "ph:money",
    value: "42,850,400",
    unit: "EGP",
    delta: 18.4,
    footer: "vs last month",
  },
];
</script>
