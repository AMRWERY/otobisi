<template>
  <div class="p-5 sm:p-6 space-y-5">
    <analytics-header />

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <revenue-by-company
        :operators="companiesByRevenue"
        :total="totalRevenue"
      />

      <bookings-timeline />

      <top-routes-table :routes="topRoutes" />

      <payment-mix :methods="paymentMethods" :total-bookings="184920" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { companiesByRevenue, topRoutes, paymentMethods, totalRevenue } =
  useAnalytics();
</script>