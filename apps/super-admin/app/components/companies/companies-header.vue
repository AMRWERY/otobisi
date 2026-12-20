<template>
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <h1
        class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        Companies
      </h1>
      <p class="text-xs sm:text-sm text-slate-400 mt-1">
        Manage registered intercity bus operators, onboarding approvals, and
        platform access.
      </p>
    </div>

    <div class="flex items-center gap-2.5 shrink-0">
      <button
        type="button"
        class="px-3.5 py-2 rounded-xl border text-xs font-semibold shadow-2xs flex items-center gap-2 transition-colors bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
      >
        <Icon name="ph:export-bold" class="w-3.5 h-3.5 text-slate-400" />
        <span>Export CSV</span>
      </button>

      <button
        type="button"
        class="px-4 py-2 bg-[#5D5FEF] hover:bg-[#4E50E6] text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-1.5 transition-all active:scale-98"
      >
        <Icon name="ph:plus-bold" class="w-3.5 h-3.5" />
        <span>Add company</span>
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>