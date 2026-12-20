<template>
  <div class="p-5 sm:p-6 space-y-5">
    <div>
      <h1
        class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        Payouts & Settlements
      </h1>
      <p class="text-xs text-slate-400 mt-0.5">
        Manage operator commissions, period settlements, and individual rate
        overrides
      </p>
    </div>

    <settlements-summary />

    <settlements-table :rows="rows" @configure="openDrawer" />

    <commission-rate-drawer
      v-model:override-enabled="overrideEnabled"
      v-model:custom-rate="customRate"
      v-model:cycle="cycle"
      :operator="selected"
      :effective-rate="effectiveRate"
      :gross-volume="grossVolume"
      :platform-fee="platformFee"
      :net-payout="netPayout"
      :rate-delta-label="rateDeltaLabel"
      @close="closeDrawer"
      @save="saveOverride"
    />
  </div>
</template>

<script setup lang="ts">
const {
  rows,
  selected,
  overrideEnabled,
  customRate,
  cycle,
  effectiveRate,
  grossVolume,
  platformFee,
  netPayout,
  rateDeltaLabel,
  openDrawer,
  closeDrawer,
  saveOverride,
} = useSettlements();
</script>
