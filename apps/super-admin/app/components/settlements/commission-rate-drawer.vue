<template>
  <Teleport to="body">
    <div
      v-if="operator"
      class="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="commission-drawer-title"
      @keydown.esc="emit('close')"
    >
      <div
        class="fixed inset-0 bg-black/40 backdrop-blur-xs"
        @click="emit('close')"
      />

      <div class="fixed inset-y-0 end-0 flex max-w-full">
        <div
          class="w-screen max-w-md flex flex-col h-full border-s shadow-2xl bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
        >
          <!-- Header -->
          <div
            class="p-5 border-b flex items-start justify-between shrink-0 border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-[#131D2F]"
          >
            <div>
              <h2
                id="commission-drawer-title"
                class="text-base font-bold text-slate-900 dark:text-white"
              >
                Configure Commission Rate
              </h2>
              <div class="text-xs font-mono text-slate-400 mt-0.5">
                {{ operator.name }}
              </div>
            </div>
            <VButton
              variant="unstyled"
              icon="ph:x-bold"
              :custom-class="SA_BTN_ICON"
              aria-label="Close"
              @click="emit('close')"
            />
          </div>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
            <!-- Override switch -->
            <div
              class="p-4 rounded-xl border flex items-center justify-between gap-3 bg-slate-50 border-slate-200 dark:bg-[#151E31] dark:border-slate-800"
            >
              <div>
                <div class="font-bold text-xs text-slate-900 dark:text-slate-100">
                  Override platform default ({{ PLATFORM_DEFAULT_RATE.toFixed(1) }}%)
                </div>
                <div class="text-[11px] text-slate-400 mt-0.5">
                  Apply a custom negotiated rate for this operator
                </div>
              </div>
              <VSwitchButton
                v-model="overrideEnabled"
                label="Override platform default"
              />
            </div>

            <!-- Custom rate -->
            <VInput
              :model-value="customRate"
              label="Custom Commission Rate (%)"
              type="number"
              step="0.1"
              min="0"
              max="100"
              variant="unstyled"
              :disabled="!overrideEnabled"
              :box-class="[SA_INPUT_BOX, !overrideEnabled ? 'opacity-50 cursor-not-allowed' : '']"
              input-class="font-mono text-sm text-slate-900 dark:text-white"
              @update:model-value="customRate = Number($event)"
            >
              <template #trailing>
                <span class="text-xs font-mono text-slate-400">%</span>
              </template>
            </VInput>

            <!-- Settlement cycle -->
            <div>
              <VFormSelect
                v-model="cycle"
                label="Effective Settlement Cycle"
                :options="SETTLEMENT_CYCLES"
              />
              <div class="flex items-center gap-1.5 text-[11px] text-slate-400 mt-1.5">
                <Icon name="ph:info" class="w-3.5 h-3.5 shrink-0" />
                <span>Applies to all bookings from next settlement cycle</span>
              </div>
            </div>

            <!-- Live impact preview -->
            <div
              class="p-4 rounded-xl border space-y-3 font-mono text-xs bg-indigo-50/40 border-indigo-100 dark:bg-[#151E31] dark:border-slate-800"
            >
              <div
                class="flex items-center justify-between pb-2 border-b border-indigo-100/80 dark:border-slate-800"
              >
                <span
                  class="text-[10px] font-bold tracking-wider uppercase text-slate-400"
                  >Live Impact Preview</span
                >
                <span class="text-[10px] text-indigo-500 font-bold">
                  {{ rateDeltaLabel }}
                </span>
              </div>

              <div class="flex items-center justify-between">
                <span class="text-slate-400 font-sans">Current Gross Volume</span>
                <span class="font-semibold text-slate-800 dark:text-slate-200">
                  {{ formatMoney(grossVolume) }} EGP
                </span>
              </div>

              <div class="flex items-center justify-between">
                <span class="text-slate-400 font-sans">
                  Platform Fee ({{ effectiveRate }}%)
                </span>
                <span class="font-bold text-amber-500 dark:text-amber-400">
                  -{{ formatMoney(platformFee) }} EGP
                </span>
              </div>

              <div
                class="flex items-center justify-between pt-2 border-t font-bold border-indigo-100/80 dark:border-slate-800"
              >
                <span class="font-sans text-slate-900 dark:text-white"
                  >Net Operator Payout</span
                >
                <span class="text-[#5D5FEF] text-sm">
                  {{ formatMoney(netPayout) }} EGP
                </span>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div
            class="p-4 border-t flex items-center justify-end gap-2.5 shrink-0 border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-[#131D2F]"
          >
            <VButton
              variant="unstyled"
              :custom-class="SA_BTN_OUTLINE"
              @click="emit('close')"
            >
              Cancel
            </VButton>
            <VButton
              variant="unstyled"
              :custom-class="SA_BTN_PRIMARY"
              @click="emit('save')"
            >
              Save Override
            </VButton>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { OperatorSettlement } from "~/types/settlements";
import {
  PLATFORM_DEFAULT_RATE,
  SETTLEMENT_CYCLES,
} from "~/composables/useSettlements";
import {
  SA_BTN_ICON,
  SA_BTN_OUTLINE,
  SA_BTN_PRIMARY,
  SA_INPUT_BOX,
} from "~/utils/ui";

defineProps<{
  /** The operator being configured; the drawer is closed while this is null */
  operator: OperatorSettlement | null;
  effectiveRate: number;
  grossVolume: number;
  platformFee: number;
  netPayout: number;
  rateDeltaLabel: string;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "save"): void;
}>();

const overrideEnabled = defineModel<boolean>("overrideEnabled", { required: true });
const customRate = defineModel<number>("customRate", { required: true });
const cycle = defineModel<string>("cycle", { required: true });

const formatMoney = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
</script>
