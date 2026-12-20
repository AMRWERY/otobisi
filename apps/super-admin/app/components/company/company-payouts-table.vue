<template>
  <div
    class="border rounded-2xl shadow-2xs overflow-hidden bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800/90"
  >
    <div
      class="p-5 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between"
    >
      <div class="flex items-center gap-3">
        <h2 class="text-sm font-bold text-slate-900 dark:text-white">
          Payouts & Commission Ledger
        </h2>
        <span
          class="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
        >
          8% Platform Fee
        </span>
      </div>
      <nuxt-link-locale
        to="/settlements"
        class="text-xs font-semibold text-[#5D5FEF] hover:underline"
      >
        View full ledger
      </nuxt-link-locale>
    </div>

    <VTable
      :columns="columns"
      :rows="payouts"
      row-key="id"
      density="comfortable"
      min-width-class="min-w-[760px]"
    >
      <template #cell-grossVolume="{ row }">
        <span class="font-semibold text-slate-900 dark:text-slate-100">
          {{ row.grossVolume.toLocaleString() }} EGP
        </span>
      </template>

      <template #cell-fee="{ row }">
        <span class="text-slate-500 dark:text-slate-400">
          {{ row.fee.toLocaleString() }} EGP
        </span>
      </template>

      <template #cell-netPayout="{ row }">
        <span class="font-bold text-slate-900 dark:text-white">
          {{ row.netPayout.toLocaleString() }} EGP
        </span>
      </template>

      <template #cell-status="{ row }">
        <span
          class="px-2.5 py-0.5 rounded text-[11px] font-bold"
          :class="
            row.status === 'Pending'
              ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
              : 'bg-indigo-500/10 text-[#5D5FEF]'
          "
        >
          {{ row.status }}
        </span>
      </template>

      <template #cell-action="{ row }">
        <VButton
          v-if="row.status === 'Pending'"
          variant="unstyled"
          custom-class="inline-flex px-3 py-1 rounded-lg border border-[#5D5FEF] text-[#5D5FEF] hover:bg-[#5D5FEF] hover:text-white text-xs font-semibold transition-all shadow-2xs active:scale-95"
          @click="emit('mark-paid', row as PayoutRecord)"
        >
          Mark as paid
        </VButton>
        <span v-else class="text-slate-300 dark:text-slate-600 font-mono">—</span>
      </template>
    </VTable>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "~/types/VTable";
import type { PayoutRecord } from "~/types/company";

defineProps<{ payouts: PayoutRecord[] }>();

const emit = defineEmits<{ (e: "mark-paid", payout: PayoutRecord): void }>();

const columns: TableColumn[] = [
  { key: "period", label: "Period" },
  { key: "grossVolume", label: "Gross Volume", mono: true },
  { key: "fee", label: "Platform Fee (8%)", mono: true },
  { key: "netPayout", label: "Net Payout", mono: true },
  { key: "status", label: "Status" },
  { key: "action", label: "Action", align: "end" },
];
</script>
