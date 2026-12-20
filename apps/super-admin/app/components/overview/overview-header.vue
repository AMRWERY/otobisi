<template>
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
    <div>
      <h1
        class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        Platform Overview
      </h1>
      <p class="text-xs text-slate-400 mt-0.5">
        Real-time operational metrics across all intercity bus operators in
        Egypt.
      </p>
    </div>

    <!-- Date Dropdown -->
    <div class="relative">
      <button
        class="px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 shadow-2xs hover:border-slate-300 transition-colors bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
      >
        <Icon name="ph:calendar-blank" class="w-3.5 h-3.5 text-slate-400" />
        <span>Last 30 Days</span>
        <Icon name="ph:caret-down" class="w-3 h-3 text-slate-400" />
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>