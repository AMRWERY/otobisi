<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div
      v-for="stat in stats"
      :key="stat.label"
      class="p-4 rounded-2xl border shadow-2xs flex flex-col justify-between bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
    >
      <div class="flex items-center justify-between text-slate-400">
        <span class="text-xs font-medium">{{ stat.label }}</span>
        <Icon :name="stat.icon" class="w-4 h-4 text-slate-400" />
      </div>
      <div class="flex items-baseline justify-between mt-3">
        <div>
          <span
            class="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 dark:text-white"
            >{{ stat.value }}</span
          >
          <span
            v-if="stat.unit"
            class="text-[11px] font-mono font-bold text-slate-400 ms-1"
            >{{ stat.unit }}</span
          >
        </div>
        <span
          class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-indigo-500/15 text-[#5D5FEF]"
        >
          {{ stat.change }}
        </span>
      </div>
    </div>

    <!-- Pending Approvals (Warning Card) -->
    <div
      class="p-4 rounded-2xl border shadow-2xs flex flex-col justify-between bg-white dark:bg-[#151722] border-amber-300 dark:border-amber-500/40 ring-1 ring-amber-400/20 dark:ring-0"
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
        <button
          class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 transition-colors"
        >
          Action required
        </button>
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
    change: "+4 this mo",
  },
  {
    label: "Total bookings (this month)",
    icon: "ph:ticket",
    value: "184,920",
    change: "+16.2%",
  },
  {
    label: "Platform revenue (this month)",
    icon: "ph:money",
    value: "42,850,400",
    unit: "EGP",
    change: "+18.4%",
  },
];
</script>