<template>
  <aside
    class="flex flex-col shrink-0 bg-white dark:bg-[#0E1726] border-e border-slate-200 dark:border-slate-800/80 h-screen z-50 select-none"
    :class="[
      // Desktop: sticky sidebar, 240px expanded / 68px collapsed
      'lg:sticky lg:top-0 lg:transition-[width] lg:duration-300',
      isCollapsed ? 'lg:w-[68px]' : 'lg:w-60',
      // Mobile: fixed sliding drawer, always full width
      'fixed top-0 inset-y-0 w-72',
      'transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]',
      // Off-screen transforms are scoped to < lg so `rtl:` can't hide the desktop sidebar
      isMobileOpen
        ? 'translate-x-0'
        : 'max-lg:-translate-x-full max-lg:rtl:translate-x-full',
    ]"
  >
    <!-- ─── Brand header ─── -->
    <div
      class="h-16 shrink-0 px-3 flex items-center border-b border-slate-100 dark:border-slate-800"
      :class="compact ? 'justify-center' : 'justify-between'"
    >
      <!-- Collapsed: the logo tile expands the sidebar -->
      <button
        v-if="compact"
        type="button"
        :class="logoTileClass"
        title="Expand sidebar"
        aria-label="Expand sidebar"
        @click="toggleCollapse"
      >
        <img src="/svg/otobisi-logo.svg" alt="otobisi-logo" class="w-8 h-8" />
      </button>

      <template v-else>
        <div class="flex items-center gap-3 min-w-0">
          <div :class="logoTileClass">
            <img
              src="/svg/otobisi-logo.svg"
              alt="otobisi-logo"
              class="w-8 h-8"
            />
          </div>
          <div class="flex flex-col">
            <div class="flex items-baseline gap-1">
              <span
                class="text-xl font-black tracking-tight text-text-primary group-hover:text-[#EA580C] transition-colors"
              >
                Otobisi<span class="text-[#EA580C]">.</span>
              </span>
            </div>
            <!-- <span
              class="text-[10px] text-text-muted font-medium leading-none mt-0.5"
            >
              Egypt Intercity Transit
            </span> -->
            <span
              class="inline-block px-1.5 py-0.2 rounded text-[10px] font-bold font-mono uppercase bg-indigo-500/15 text-[#5D5FEF] mt-0.5"
            >
              Super Admin
            </span>
          </div>
        </div>

        <!-- Mobile: close drawer -->
        <button
          type="button"
          class="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
          title="Close sidebar"
          @click="closeMobile"
        >
          <Icon name="ph:x-bold" class="w-4 h-4" />
        </button>

        <!-- Desktop: collapse -->
        <button
          type="button"
          class="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
          @click="toggleCollapse"
        >
          <Icon name="ph:caret-double-left" class="w-4 h-4 rtl:rotate-180" />
        </button>
      </template>
    </div>

    <!-- ─── Navigation ─── -->
    <nav
      class="flex-1 min-h-0 overflow-y-auto py-3 space-y-1 text-xs font-medium"
      :class="compact ? 'px-3' : 'px-2.5'"
      @scroll.passive="tip = null"
    >
      <nuxt-link-locale
        v-for="item in navItems"
        :key="item.label"
        :to="item.to"
        :aria-label="compact ? item.label : undefined"
        :aria-current="isItemActive(item.to) ? 'page' : undefined"
        :class="[
          'group relative flex items-center rounded-lg border-s-[3px] transition-colors duration-150 cursor-pointer',
          compact ? 'justify-center h-10' : 'gap-3 px-3 py-2',
          isItemActive(item.to)
            ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-600/[0.08] dark:bg-indigo-500/10 text-indigo-800 dark:text-indigo-300 font-semibold'
            : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/60',
        ]"
        @click="closeMobile"
        @mouseenter="showTip($event, item)"
        @focus="showTip($event, item)"
        @mouseleave="tip = null"
        @blur="tip = null"
      >
        <Icon
          :name="item.icon"
          :class="[
            'w-4 h-4 shrink-0 transition-colors duration-150',
            item.iconClass,
            isItemActive(item.to)
              ? 'text-indigo-600 dark:text-indigo-300'
              : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200',
          ]"
        />
        <template v-if="!compact">
          <span class="truncate flex-1">{{ item.label }}</span>
          <span
            v-if="item.badge"
            class="px-1.5 py-0.2 rounded-full text-[10px] font-bold font-mono bg-amber-500/15 text-amber-600 dark:text-amber-400"
          >
            {{ item.badge }}
          </span>
        </template>
      </nuxt-link-locale>
    </nav>

    <!-- ─── Pinned controls + profile ─── -->
    <div
      class="shrink-0 p-2.5 space-y-1.5 border-t border-slate-100 dark:border-slate-800"
    >
      <nuxt-link-locale
        to="/help"
        :class="[
          'flex items-center rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors',
          compact ? 'justify-center h-10' : 'gap-3 px-3 py-2',
        ]"
        :aria-label="compact ? 'Help' : undefined"
      >
        <Icon name="ph:question" class="w-4 h-4 shrink-0" />
        <span v-if="!compact">Help</span>
      </nuxt-link-locale>

      <div
        class="p-2 rounded-xl border bg-slate-50 dark:bg-[#131D2F] border-slate-200/80 dark:border-slate-800 flex items-center gap-2.5 mt-2"
        :class="compact ? 'justify-center' : ''"
      >
        <div
          class="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs"
        >
          KM
        </div>
        <div v-if="!compact" class="leading-none truncate">
          <div
            class="text-xs font-bold truncate text-slate-900 dark:text-white"
          >
            Amr Mohamed
          </div>
          <div class="text-[10px] text-slate-400 truncate mt-0.5 font-mono">
            amr@otobisi.eg
          </div>
        </div>
      </div>
    </div>
  </aside>

  <!-- Collapsed-mode tooltip: fixed beside the 68px rail, above everything -->
  <Teleport to="body">
    <div
      v-if="tip && compact"
      role="tooltip"
      class="fixed start-[72px] z-[60] -translate-y-1/2 pointer-events-none flex items-center gap-2 px-2.5 py-1.5 rounded-md shadow-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold border border-slate-700 whitespace-nowrap"
      :style="{ top: `${tip.top}px` }"
    >
      {{ tip.label }}
      <span
        v-if="tip.badge"
        class="text-[10px] font-mono px-1.5 rounded bg-amber-500/25 text-amber-200"
      >
        {{ tip.badge }}
      </span>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import type { NavItem } from "~/types/layouts";

const route = useRoute();
const localePath = useLocalePath();
const { isMobileOpen, isCollapsed, closeMobile, toggleCollapse } =
  useSuperAdminSidebar();

// Icon-only rail (desktop). The mobile drawer is always full width.
const compact = computed(() => isCollapsed.value && !isMobileOpen.value);

const logoTileClass =
  "w-11 h-11 shrink-0 rounded-lg flex items-center justify-center";

const isItemActive = (to: string) => {
  // Items without a route yet (`to: ""`) are never active
  if (!to) return false;
  const target = localePath(to);
  if (to === "/") {
    return (
      route.path === target ||
      route.path === "/" ||
      route.path === "/ar" ||
      route.path === "/en"
    );
  }
  // localePath() returns "" for routes that don't exist yet, and every path starts with ""
  if (!target) return false;
  return route.path === target || route.path.startsWith(`${target}/`);
};

// ── Collapsed-mode tooltip ──────────────────────────────
const tip = ref<{ label: string; badge?: string; top: number } | null>(null);

function showTip(event: Event, item: NavItem) {
  if (!compact.value) return;
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  tip.value = {
    label: item.label,
    badge: item.badge,
    top: rect.top + rect.height / 2,
  };
}

// Expanding or opening the drawer makes the tooltip meaningless
watch(compact, () => (tip.value = null));

// Badges are placeholders until live counts exist
const navItems: NavItem[] = [
  { label: "Overview", icon: "ph:squares-four-bold", to: "/" },
  { label: "Companies", icon: "ph:buildings", to: "/companies" },
  {
    label: "Fleet & Routes",
    icon: "ph:git-fork",
    to: "",
    iconClass: "rotate-90",
  },
  { label: "Bookings", icon: "ph:ticket", to: "" },
  { label: "Settlements", icon: "ph:money-wavy", to: "" },
  { label: "Approvals", icon: "ph:folder-user", to: "", badge: "7" },
  { label: "Settings", icon: "ph:gear", to: "" },
];
</script>