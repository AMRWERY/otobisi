<template>
  <div
    class="rounded-2xl border shadow-2xs overflow-hidden bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div
      class="p-4 sm:p-5 pb-3 border-b flex items-center justify-between border-slate-100 dark:border-slate-800"
    >
      <div>
        <h3 class="font-bold text-sm text-slate-900 dark:text-white">
          Recent Platform Activity
        </h3>
        <p class="text-xs text-slate-400">
          Latest system events, approvals, and settlement updates across
          Egyptian routes.
        </p>
      </div>
      <nuxt-link-locale
        to=""
        class="text-xs font-semibold text-[#5D5FEF] hover:underline"
        >View audit log</nuxt-link-locale
      >
    </div>

    <div class="divide-y divide-slate-100 dark:divide-slate-800/80">
      <div
        v-for="activity in recentActivities"
        :key="activity.id"
        class="p-4 sm:px-5 flex items-start justify-between gap-4 hover:bg-slate-500/5 transition-colors"
      >
        <div class="flex items-start gap-3">
          <div
            :class="activity.badgeBg"
            class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
          >
            <Icon
              :name="activity.icon"
              class="w-4 h-4"
              :class="activity.iconColor"
            />
          </div>
          <div>
            <div class="font-bold text-xs text-slate-900 dark:text-slate-200">
              {{ activity.title }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
              {{ activity.description }}
            </div>
          </div>
        </div>

        <span
          class="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0"
        >
          {{ activity.time }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ActivityItem } from "~/types/overview";

const recentActivities = ref<ActivityItem[]>([
  {
    id: 1,
    title: "New company registered: Delta Coaches",
    description:
      "Submitted commercial registration & fleet documents for Cairo–Alexandria corridor.",
    time: "12 mins ago",
    icon: "ph:buildings-bold",
    iconColor: "text-indigo-400",
    badgeBg: "bg-indigo-500/10",
  },
  {
    id: 2,
    title: "Large corporate booking made (#OTB-98421)",
    description:
      "45 seats reserved on GoBus Egypt (Cairo → Hurghada) — 24,750 EGP",
    time: "38 mins ago",
    icon: "ph:ticket-bold",
    iconColor: "text-blue-400",
    badgeBg: "bg-blue-500/10",
  },
  {
    id: 3,
    title: "Company flagged for review: Red Sea Transit",
    description:
      "Automated threshold triggered: 3 consecutive departure delays > 45 mins",
    time: "2 hrs ago",
    icon: "ph:warning-bold",
    iconColor: "text-amber-500",
    badgeBg: "bg-amber-500/10",
  },
  {
    id: 4,
    title: "Settlement batch #STL-2025-05 completed",
    description:
      "Disbursed 8,420,000 EGP across 34 verified operator accounts.",
    time: "5 hrs ago",
    icon: "ph:check-circle-bold",
    iconColor: "text-emerald-500",
    badgeBg: "bg-emerald-500/10",
  },
]);
</script>