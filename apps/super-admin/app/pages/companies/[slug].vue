<template>
  <div v-if="company" class="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto">
    <company-hero
      :company="company"
      :is-suspended="isSuspended"
      @toggle-suspend="toggleSuspend"
    />

    <VTabs v-model="activeTab" :tabs="COMPANY_DETAILS_TABS" />

    <company-metrics />

    <company-payouts-table :payouts="payouts" @mark-paid="markPaid" />

    <company-trips-table :trips="recentTrips" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();

const company = findCompanyBySlug(String(route.params.slug));

if (!company) {
  throw createError({
    statusCode: 404,
    statusMessage: "Company not found",
    fatal: true,
  });
}

const { isSuspended, activeTab, payouts, recentTrips, toggleSuspend, markPaid } =
  useCompanyDetails(company.status === "suspended");
</script>
