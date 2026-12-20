<template>
  <div
    class="lg:col-span-7 p-5 rounded-2xl border shadow-2xs flex flex-col justify-between bg-white dark:bg-[#0E1726] border-slate-200/90 dark:border-slate-800/80"
  >
    <div>
      <div class="flex items-center justify-between mb-2">
        <div>
          <h3 class="font-bold text-sm text-slate-900 dark:text-white">
            Platform-wide bookings
          </h3>
          <p class="text-xs text-slate-400">
            Daily ticket volume across all operators (Last 30 Days)
          </p>
        </div>
        <div class="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
          <span class="w-2 h-2 rounded-full bg-[#5D5FEF]"></span>
          <span>Bookings</span>
        </div>
      </div>

      <!-- SVG Area Chart -->
      <div class="relative h-60 w-full mt-4">
        <svg
          class="w-full h-full overflow-visible"
          viewBox="0 0 540 180"
          fill="none"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#5D5FEF" stop-opacity="0.3" />
              <stop offset="100%" stop-color="#5D5FEF" stop-opacity="0.0" />
            </linearGradient>
          </defs>

          <!-- Horizontal Grid Lines -->
          <g class="text-[10px] font-mono fill-slate-400">
            <template v-for="line in gridLines" :key="line.y">
              <line
                x1="30"
                :y1="line.y"
                x2="540"
                :y2="line.y"
                class="stroke-[#F1F5F9] dark:stroke-[#1E293B]"
                :stroke-dasharray="line.dashed ? '3 3' : undefined"
              />
              <text :x="line.labelX" :y="line.y + 4">{{ line.label }}</text>
            </template>
          </g>

          <path
            :d="`${curve} L 540 170 L 30 170 Z`"
            fill="url(#chartGradient)"
          />
          <path
            :d="curve"
            stroke="#5D5FEF"
            stroke-width="2.5"
            stroke-linecap="round"
            fill="none"
          />
          <circle
            cx="510"
            cy="40"
            r="4"
            fill="#5D5FEF"
            stroke="#ffffff"
            stroke-width="2"
          />
        </svg>

        <!-- X Axis Days -->
        <div
          class="flex justify-between text-[10px] font-mono text-slate-400 pl-8 pr-1 mt-2"
        >
          <span v-for="day in days" :key="day">{{ day }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const curve =
  "M 30 135 Q 60 125 90 130 T 150 115 T 210 100 T 270 90 T 330 75 T 390 65 T 450 60 T 510 40 T 540 35";

const gridLines = [
  { y: 20, label: "8k", labelX: 5, dashed: true },
  { y: 60, label: "6k", labelX: 5, dashed: true },
  { y: 100, label: "4k", labelX: 5, dashed: true },
  { y: 140, label: "2k", labelX: 5, dashed: true },
  { y: 170, label: "0", labelX: 12, dashed: false },
];

const days = ["May 01", "May 07", "May 14", "May 21", "May 27", "May 30"];
</script>