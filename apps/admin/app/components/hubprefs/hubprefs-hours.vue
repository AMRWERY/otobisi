<template>
  <settings-section-card
    id="hubprefs-hours"
    title="Operating Hours"
    subtitle="When the hub's gates, counters and dispatch desk are staffed."
    icon="ph:clock-bold"
    icon-class="bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-500/15 dark:border-amber-500/25 dark:text-amber-300"
  >
    <div class="border border-border/80 rounded-xl overflow-hidden">
      <VTable
        :columns="hoursColumns"
        :rows="HUBPREFS_DAYS"
        row-key="key"
        min-width-class="min-w-[480px]"
      >
        <template #cell-label="{ row }">
          <span class="font-semibold text-text-primary">{{ row.label }}</span>
        </template>

        <template #cell-open="{ row }">
          <VSwitchButton
            v-model="form.hours[row.key as HubPrefsDayKey].open"
            :label="`${row.label} open`"
          />
        </template>

        <template #cell-from="{ row }">
          <VInput
            v-model="form.hours[row.key as HubPrefsDayKey].from"
            type="time"
            size="sm"
            rounded="lg"
            :disabled="!form.hours[row.key as HubPrefsDayKey].open"
          />
        </template>

        <template #cell-to="{ row }">
          <VInput
            v-model="form.hours[row.key as HubPrefsDayKey].to"
            type="time"
            size="sm"
            rounded="lg"
            :disabled="!form.hours[row.key as HubPrefsDayKey].open"
          />
        </template>

        <template #cell-hours="{ row }">
          <template v-if="form.hours[row.key as HubPrefsDayKey].open">
            {{ hubprefsOpenHours(form.hours[row.key as HubPrefsDayKey].from, form.hours[row.key as HubPrefsDayKey].to) }}h
            <span
              v-if="form.hours[row.key as HubPrefsDayKey].to <= form.hours[row.key as HubPrefsDayKey].from"
              class="text-[10px]"
            >
              (+1d)
            </span>
          </template>
          <span v-else>Closed</span>
        </template>
      </VTable>
    </div>
  </settings-section-card>
</template>

<script lang="ts" setup>
import type { TableColumn } from "~/types/VTable";
import type { HubPrefsDayKey, HubPrefsForm } from "~/types/hubprefs";

// The page's reactive form; fields are edited in place
const hoursColumns: TableColumn[] = [
  { key: "label", label: "Day" },
  { key: "open", label: "Open" },
  { key: "from", label: "From", headerClass: "w-36", cellClass: "w-36" },
  { key: "to", label: "Until", headerClass: "w-36", cellClass: "w-36" },
  { key: "hours", label: "Hours", mono: true, cellClass: "text-text-muted" },
];

const form = defineModel<HubPrefsForm>({ required: true });
</script>
