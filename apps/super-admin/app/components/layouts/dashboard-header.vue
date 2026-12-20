<template>
  <header
    class="h-16 px-5 bg-white/95 dark:bg-[#0E1726]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-4 sticky top-0 z-30 shrink-0 transition-colors"
  >
    <!-- ─── Left: hamburger + search ─── -->
    <div class="flex items-center gap-3 flex-1 min-w-0">
      <!-- Mobile hamburger (hidden on desktop) -->
      <div class="lg:hidden shrink-0">
        <VButton
          variant="unstyled"
          icon="ph:list-bold"
          icon-class="w-5 h-5"
          :custom-class="SA_BTN_ICON"
          title="Open Sidebar"
          aria-label="Open Sidebar"
          @click="toggleMobile"
        />
      </div>

      <VInput
        v-model="search"
        class="w-96 max-w-full"
        variant="unstyled"
        icon="ph:magnifying-glass"
        icon-class="w-4 h-4 text-slate-400"
        placeholder="Search companies, bookings, users..."
        :box-class="SA_INPUT_BOX"
        :input-class="SA_INPUT_TEXT"
      />
    </div>

    <!-- ─── Right: notifications, toggles, org ─── -->
    <div class="flex items-center gap-3 shrink-0">
      <div class="relative">
        <VButton
          variant="unstyled"
          icon="ph:bell"
          :custom-class="SA_BTN_ICON"
          title="Notifications"
          aria-label="Notifications"
        />
        <span
          class="absolute top-1.5 end-1.5 w-2 h-2 bg-indigo-500 rounded-full pointer-events-none"
        ></span>
      </div>

      <!-- Theme & Locale toggles from @otobisi/ui -->
      <div class="flex items-center gap-1">
        <LazyVToggleLocale />

        <LazyVToggleTheme />
      </div>

      <div class="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-0.5" />

      <!-- Org / User Menu -->
      <VDropdownMenu :items="menuItems" align="right" width="w-52">
        <template #trigger>
          <VButton
            variant="unstyled"
            icon-right="ph:caret-down"
            icon-class="w-3 h-3 text-slate-400"
            custom-class="gap-2 ps-2 pe-1 py-1 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span
              class="w-6 h-6 rounded-md bg-[#5D5FEF] text-white flex items-center justify-center text-[10px] font-bold"
            >
              SA
            </span>
            <span class="hidden sm:inline font-mono text-[11px]"
              >Otobisi Platform</span
            >
          </VButton>
        </template>

        <template #header>
          <div class="px-3 py-2">
            <p class="text-xs font-bold text-slate-900 dark:text-white">
              Karim El-Masry
            </p>
            <p class="text-[11px] text-slate-400 truncate font-mono">
              karim@otobisi.eg
            </p>
          </div>
        </template>
      </VDropdownMenu>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { SA_BTN_ICON, SA_INPUT_BOX, SA_INPUT_TEXT } from "~/utils/ui";
import type { DropdownItem } from "~/types/VDropdownMenu";

const { toggleMobile } = useSuperAdminSidebar();

const search = ref("");

const menuItems: DropdownItem[] = [
  {
    type: "link",
    label: "My Profile",
    to: "/profile",
    icon: "ph:user-circle-bold",
    iconClass: "text-slate-400",
  },
  {
    type: "link",
    label: "Platform Settings",
    to: "/settings",
    icon: "ph:sliders-bold",
    iconClass: "text-slate-400",
  },
  { type: "divider" },
  {
    type: "link",
    label: "Sign Out",
    to: "/auth/login",
    icon: "ph:sign-out-bold",
    iconClass: "text-rose-600",
    danger: true,
  },
];
</script>
