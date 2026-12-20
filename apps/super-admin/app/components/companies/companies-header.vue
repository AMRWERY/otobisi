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
      <VButton
        variant="unstyled"
        icon="ph:export-bold"
        icon-class="text-slate-400"
        :custom-class="SA_BTN_OUTLINE"
      >
        Export CSV
      </VButton>

      <VButton
        variant="unstyled"
        icon="ph:plus-bold"
        :custom-class="SA_BTN_PRIMARY"
      >
        Add company
      </VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SA_BTN_OUTLINE, SA_BTN_PRIMARY } from "~/utils/ui";
</script>
