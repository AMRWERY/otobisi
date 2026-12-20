<template>
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <!-- Filter Pills -->
    <div
      class="p-1 rounded-xl border flex flex-wrap items-center gap-1 text-xs font-medium w-fit bg-slate-200/60 dark:bg-[#0E1726] border-slate-200 dark:border-slate-800/90"
    >
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="px-3 py-1.5 rounded-lg transition-all"
        :class="
          activeTab === tab.id
            ? 'bg-[#5D5FEF] text-white font-semibold shadow-xs'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
        "
        @click="activeTab = tab.id"
      >
        {{ tab.label }} ({{ tab.count }})
      </button>
    </div>

    <!-- Search Input -->
    <div class="relative w-full md:w-80">
      <Icon
        name="ph:magnifying-glass"
        class="w-4 h-4 absolute start-3 top-2.5 text-slate-400"
      />
      <input
        v-model="search"
        type="text"
        placeholder="Search companies by name or email..."
        class="w-full ps-9 pe-3 py-1.5 text-xs rounded-xl border outline-none transition-colors shadow-2xs font-sans bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-indigo-600 dark:focus:border-indigo-500"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CompanyFilterTab, CompanyFilterTabItem } from "~/types/company";

defineProps<{ tabs: CompanyFilterTabItem[] }>();

const activeTab = defineModel<CompanyFilterTab>("activeTab", {
  required: true,
});

const search = defineModel<string>("search", { required: true });
</script>