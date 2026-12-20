<template>
  <div class="w-full p-6 sm:p-8 font-sans">
    <div class="max-w-7xl mx-auto space-y-6">
      <companies-header />

      <companies-filters
        v-model:active-tab="activeTab"
        v-model:search="searchQuery"
        :tabs="filterTabs"
      />

      <companies-table
        v-model:selected-ids="selectedIds"
        :companies="filteredCompanies"
        @action="handleAction"
        @bulk-action="handleBulkAction"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  activeTab,
  searchQuery,
  selectedIds,
  filterTabs,
  filteredCompanies,
  handleAction,
  handleBulkAction,
} = useCompanies();
</script>
