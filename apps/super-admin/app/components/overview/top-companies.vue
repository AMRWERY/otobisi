<template>
  <div
    class="lg:col-span-5 p-5 rounded-2xl border shadow-2xs flex flex-col justify-between bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div>
      <div class="mb-3">
        <h3 class="font-bold text-sm text-slate-900 dark:text-white">
          Top 5 companies by revenue this month
        </h3>
        <p class="text-xs text-slate-400">Gross ticket volume in EGP</p>
      </div>

      <!-- Ranked Bars List -->
      <div class="space-y-3.5 mt-4">
        <div
          v-for="company in topCompanies"
          :key="company.rank"
          class="space-y-1"
        >
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-800 dark:text-slate-200">
              {{ company.rank }}. {{ company.name }}
            </span>
            <span class="font-bold font-mono text-slate-900 dark:text-white">
              {{ company.revenue.toLocaleString() }} EGP
            </span>
          </div>
          <div
            class="w-full h-1.5 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800"
          >
            <div
              class="h-full rounded-full bg-[#5D5FEF] transition-all duration-500"
              :style="{ width: company.percentage + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Link -->
    <div
      class="pt-4 mt-4 border-t flex items-center justify-between text-xs border-slate-100 text-slate-500 dark:border-slate-800 dark:text-slate-400"
    >
      <span class="font-mono text-[11px]">Updated 2 mins ago</span>
      <nuxt-link-locale
        to=""
        class="font-semibold text-[#5D5FEF] hover:underline flex items-center gap-1"
      >
        <span>View all companies</span>
        <Icon name="ph:arrow-right-bold" class="w-3 h-3" />
      </nuxt-link-locale>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TopCompany } from "~/types/overview";

const topCompanies = ref<TopCompany[]>([
  { rank: 1, name: "GoBus Egypt", revenue: 12480000, percentage: 95 },
  { rank: 2, name: "NileBus Express", revenue: 9320500, percentage: 74 },
  { rank: 3, name: "SuperJet", revenue: 7840200, percentage: 62 },
  { rank: 4, name: "Blue Bus", revenue: 5190800, percentage: 41 },
  { rank: 5, name: "White Bus", revenue: 3910400, percentage: 31 },
]);
</script>