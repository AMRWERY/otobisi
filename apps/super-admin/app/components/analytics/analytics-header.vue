<template>
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
    <div>
      <h1
        class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        Platform Analytics
      </h1>
      <p class="text-xs text-slate-400 mt-0.5">
        Cross-operator revenue, booking velocity, corridor demand, and payment
        mix.
      </p>
    </div>

    <div class="flex items-center gap-2 shrink-0 flex-wrap">
      <VButton
        variant="unstyled"
        icon="ph:calendar-blank"
        icon-class="text-slate-400"
        icon-right="ph:caret-down"
        :custom-class="SA_BTN_OUTLINE"
      >
        Last 30 Days: May 1 – May 30, 2025
      </VButton>

      <VButton
        variant="unstyled"
        icon="ph:download-simple"
        icon-class="text-slate-400"
        :custom-class="SA_BTN_OUTLINE"
      >
        Export
      </VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SA_BTN_OUTLINE } from "~/utils/ui";
</script>