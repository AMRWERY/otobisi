<template>
  <div class="space-y-6">
    <VBreadcrumb :items="breadcrumbs" />

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <!-- Operator Avatar -->
        <div
          class="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg font-mono shadow-xs bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-300"
        >
          {{ company.initials }}
        </div>
        <div>
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1
              class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {{ company.name }}
            </h1>
            <company-status-pill :status="isSuspended ? 'suspended' : 'active'" />
          </div>
          <div
            class="flex items-center gap-2 text-xs text-slate-400 font-mono mt-1"
          >
            <span>{{ companyCode(company) }}</span>
            <span>•</span>
            <span>Intercity Coach & Express Fleet</span>
          </div>
        </div>
      </div>

      <!-- Suspend / Reactivate -->
      <VButton
        variant="unstyled"
        :icon="isSuspended ? 'ph:check-circle-bold' : 'ph:prohibit-bold'"
        :custom-class="[
          SA_BTN_OUTLINE,
          'self-start sm:self-auto',
          isSuspended
            ? '!border-emerald-300 !text-emerald-700 hover:!bg-emerald-50 dark:!border-emerald-500/40 dark:!text-emerald-400 dark:hover:!bg-emerald-500/10'
            : '!border-red-300 !text-red-600 hover:!bg-red-50 dark:!border-red-500/40 dark:!text-red-400 dark:hover:!bg-red-500/10',
        ]"
        @click="emit('toggle-suspend')"
      >
        {{ isSuspended ? "Reactivate account" : "Suspend account" }}
      </VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SA_BTN_OUTLINE } from "~/utils/ui";
import type { BreadcrumbItem } from "~/types/VBreadcrumb";
import type { Company } from "~/types/company";

const props = defineProps<{ company: Company; isSuspended: boolean }>();

const emit = defineEmits<{ (e: "toggle-suspend"): void }>();

const breadcrumbs = computed<BreadcrumbItem[]>(() => [
  { label: "Companies", to: "/companies" },
  { label: props.company.name },
]);
</script>
