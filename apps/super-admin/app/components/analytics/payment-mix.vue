<template>
  <div
    class="p-5 rounded-2xl border shadow-2xs bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div class="flex items-center justify-between mb-1">
      <h3 class="font-bold text-sm text-slate-900 dark:text-white">
        Booking Share by Payment Method
      </h3>
      <span
        class="text-[11px] font-mono text-emerald-600 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20"
      >
        100% Settled
      </span>
    </div>
    <p class="text-xs text-slate-400 mb-4">
      Distribution across checkout rails
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
      <!-- Donut -->
      <div class="sm:col-span-5 relative flex items-center justify-center py-2">
        <svg class="w-40 h-40 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            :r="RADIUS"
            fill="transparent"
            class="stroke-slate-100 dark:stroke-slate-800"
            stroke-width="13"
          />
          <circle
            v-for="slice in slices"
            :key="slice.label"
            cx="50"
            cy="50"
            :r="RADIUS"
            fill="transparent"
            :stroke="slice.color"
            stroke-width="13"
            :stroke-dasharray="`${slice.length} ${CIRCUMFERENCE}`"
            :stroke-dashoffset="-slice.offset"
          />
        </svg>
        <div
          class="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <span
            class="text-base font-extrabold font-mono text-slate-900 dark:text-white"
            >{{ totalBookings.toLocaleString() }}</span
          >
          <span
            class="text-[9px] font-mono uppercase tracking-wider text-slate-400"
            >Bookings</span
          >
        </div>
      </div>

      <!-- Legend -->
      <div class="sm:col-span-7 space-y-2.5 text-xs font-mono">
        <div
          v-for="method in methods"
          :key="method.label"
          class="flex items-center justify-between"
        >
          <div class="flex items-center gap-2">
            <span
              class="w-2.5 h-2.5 rounded-xs"
              :style="{ background: method.color }"
            ></span>
            <span class="text-slate-700 dark:text-slate-300">{{
              method.label
            }}</span>
          </div>
          <span class="font-bold text-slate-900 dark:text-white"
            >{{ method.percentage }}%</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PaymentMethodShare } from "~/types/analytics";

const props = defineProps<{
  methods: PaymentMethodShare[];
  totalBookings: number;
}>();

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Each slice starts where the previous one ended
const slices = computed(() => {
  let offset = 0;
  return props.methods.map((method) => {
    const length = (method.percentage / 100) * CIRCUMFERENCE;
    const slice = { ...method, length, offset };
    offset += length;
    return slice;
  });
});
</script>