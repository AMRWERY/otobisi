<template>
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <VTabs
      v-model="activeTab"
      :tabs="tabs.map((tab) => ({ key: tab.id, label: `${tab.label} (${tab.count})` }))"
    />

    <VInput
      v-model="search"
      class="w-full md:w-80"
      variant="unstyled"
      icon="ph:magnifying-glass"
      icon-class="w-4 h-4 text-slate-400"
      placeholder="Search companies by name or email..."
      clearable
      :box-class="SA_INPUT_BOX"
      :input-class="SA_INPUT_TEXT"
    />
  </div>
</template>

<script setup lang="ts">
import { SA_INPUT_BOX, SA_INPUT_TEXT } from "~/utils/ui";
import type { CompanyFilterTab, CompanyFilterTabItem } from "~/types/company";

defineProps<{ tabs: CompanyFilterTabItem[] }>();

const activeTab = defineModel<CompanyFilterTab>("activeTab", { required: true });
const search = defineModel<string>("search", { required: true });
</script>
