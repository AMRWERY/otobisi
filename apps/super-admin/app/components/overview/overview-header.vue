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

    <!-- Date range -->
    <VButton
      variant="unstyled"
      icon="ph:calendar-blank"
      icon-class="text-slate-400"
      icon-right="ph:caret-down"
      :custom-class="SA_BTN_OUTLINE"
    >
      Last 30 Days
    </VButton>
  </div>
</template>

<script setup lang="ts">
import { SA_BTN_OUTLINE } from "~/utils/ui";
</script>