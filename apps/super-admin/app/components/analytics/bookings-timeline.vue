<template>
  <div
    class="p-5 rounded-2xl border shadow-2xs bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div class="flex items-center justify-between mb-1 gap-3 flex-wrap">
      <div>
        <h3 class="font-bold text-sm text-slate-900 dark:text-white">
          Platform Bookings Over Time
        </h3>
        <p class="text-xs text-slate-400">
          Daily ticket velocity (May 1 – May 30, 2025)
        </p>
      </div>

      <label class="flex items-center gap-2 text-xs font-mono">
        <span class="text-slate-400 text-[11px]">Overlay companies</span>
        <VSwitchButton v-model="overlay" label="Overlay companies" />
      </label>
    </div>

    <!-- Legend -->
    <div class="flex items-center gap-4 text-xs font-mono mt-3 mb-2 flex-wrap">
      <span
        v-for="line in visibleLines"
        :key="line.label"
        class="flex items-center gap-1.5"
      >
        <span
          class="w-2 h-2 rounded-full"
          :style="{ background: line.color }"
        ></span>
        <span class="text-slate-600 dark:text-slate-300">{{ line.label }}</span>
      </span>
    </div>

    <!-- Multi-line SVG Chart -->
    <div class="relative h-56 w-full mt-2">
      <svg
        class="w-full h-full overflow-visible"
        viewBox="0 0 540 160"
        fill="none"
      >
        <g class="text-[9px] font-mono fill-slate-400">
          <template v-for="grid in gridLines" :key="grid.y">
            <line
              x1="30"
              :y1="grid.y"
              x2="540"
              :y2="grid.y"
              class="stroke-[#F1F5F9] dark:stroke-[#1E293B]"
              :stroke-dasharray="grid.dashed ? '3 3' : undefined"
            />
            <text :x="grid.labelX" :y="grid.y + 3">{{ grid.label }}</text>
          </template>
        </g>

        <path
          v-for="line in visibleLines"
          :key="line.label"
          :d="line.path"
          :stroke="line.color"
          stroke-width="2.2"
          stroke-linecap="round"
          fill="none"
        />
      </svg>

      <div
        class="flex justify-between text-[10px] font-mono text-slate-400 ps-8 pe-1 mt-1"
      >
        <span v-for="day in days" :key="day">{{ day }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const overlay = ref(true);

const lines = [
  {
    label: "Total / GoBus",
    color: "#5D5FEF",
    overlay: false,
    path: "M 30 105 Q 60 90 90 95 T 150 80 T 210 65 T 270 58 T 330 48 T 390 40 T 450 42 T 510 30 T 540 28",
  },
  {
    label: "NileBus",
    color: "#10B981",
    overlay: true,
    path: "M 30 118 Q 60 110 90 112 T 150 102 T 210 92 T 270 85 T 330 78 T 390 70 T 450 72 T 510 60 T 540 58",
  },
  {
    label: "SuperJet",
    color: "#F59E0B",
    overlay: true,
    path: "M 30 128 Q 60 125 90 120 T 150 115 T 210 108 T 270 100 T 330 95 T 390 90 T 450 88 T 510 80 T 540 78",
  },
];

const visibleLines = computed(() =>
  lines.filter((line) => overlay.value || !line.overlay),
);

const gridLines = [
  { y: 15, label: "8.0k", labelX: 5, dashed: true },
  { y: 50, label: "6.0k", labelX: 5, dashed: true },
  { y: 85, label: "4.0k", labelX: 5, dashed: true },
  { y: 120, label: "2.0k", labelX: 5, dashed: true },
  { y: 145, label: "0", labelX: 12, dashed: false },
];

const days = ["May 1", "May 7", "May 14", "May 21", "May 27", "May 30"];
</script>