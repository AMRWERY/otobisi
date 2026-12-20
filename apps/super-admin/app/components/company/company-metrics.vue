<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <VStatCard
      v-for="metric in metrics"
      :key="metric.label"
      wide
      :label="metric.label"
      :icon="metric.icon"
      :value="metric.value"
      :unit="metric.unit"
      :delta="metric.delta"
      footer="vs previous 30d"
    />
  </div>
</template>

<script setup lang="ts">
import type { StatItem } from "~/types/overview";

const metrics: StatItem[] = [
  { label: "Total bookings (30d)", icon: "ph:ticket", value: "68,420", delta: 14.2 },
  { label: "Gross revenue (30d)", icon: "ph:money", value: "14,220,500", unit: "EGP", delta: 18.1 },
  { label: "Average occupancy", icon: "ph:chart-bar", value: "88.4%", delta: 2.3 },
];
</script>
