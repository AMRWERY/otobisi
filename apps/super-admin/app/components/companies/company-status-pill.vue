<template>
  <span
    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border"
    :class="config.pill"
  >
    <span class="w-1.5 h-1.5 rounded-full" :class="config.dot"></span>
    <span>{{ config.label }}</span>
  </span>
</template>

<script setup lang="ts">
import type { CompanyStatus } from "~/types/company";

const props = defineProps<{ status: CompanyStatus }>();

const CONFIG: Record<
  CompanyStatus,
  { label: string; pill: string; dot: string }
> = {
  pending: {
    label: "Pending approval",
    pill: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    dot: "bg-amber-500",
  },
  active: {
    label: "Active",
    pill: "bg-indigo-500/10 text-[#5D5FEF] border-indigo-500/20",
    dot: "bg-[#5D5FEF]",
  },
  suspended: {
    label: "Suspended",
    pill: "bg-red-500/10 text-red-500 border-red-500/20",
    dot: "bg-red-500",
  },
};

const config = computed(() => CONFIG[props.status]);
</script>