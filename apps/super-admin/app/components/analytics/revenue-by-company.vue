<template>
  <div
    class="p-5 rounded-2xl border shadow-2xs bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div class="flex items-center justify-between mb-1 gap-3">
      <h3 class="font-bold text-sm text-slate-900 dark:text-white">
        Companies by Revenue
      </h3>
      <span
        class="text-[11px] font-mono font-bold text-slate-400 px-2 py-0.5 rounded bg-slate-500/10 whitespace-nowrap"
      >
        {{ total.toLocaleString() }} EGP Total
      </span>
    </div>
    <p class="text-xs text-slate-400 mb-4">
      Gross ticket volume (EGP) across top {{ operators.length }} operators
    </p>

    <div class="space-y-3.5">
      <div v-for="op in operators" :key="op.name" class="space-y-1">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-slate-800 dark:text-slate-200">
            {{ op.name }}
          </span>
          <span class="font-bold font-mono text-slate-900 dark:text-white">
            {{ op.revenue.toLocaleString() }} EGP
          </span>
        </div>
        <div
          class="w-full h-1.5 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800"
        >
          <div
            class="h-full rounded-full bg-[#5D5FEF] transition-all duration-500"
            :style="{ width: op.percentage + '%' }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RevenueOperator } from "~/types/analytics";

defineProps<{ operators: RevenueOperator[]; total: number }>();
</script>