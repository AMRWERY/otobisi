<template>
  <header
    class="h-16 px-5 bg-white/95 dark:bg-[#0E1726]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-4 sticky top-0 z-30 shrink-0 transition-colors"
  >
    <!-- ─── Left: hamburger + search ─── -->
    <div class="flex items-center gap-3 flex-1 min-w-0">
      <!-- Mobile hamburger (hidden on desktop) -->
      <button
        type="button"
        class="lg:hidden p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
        title="Open Sidebar"
        @click="toggleMobile"
      >
        <Icon name="ph:list-bold" class="w-5 h-5" />
      </button>

      <div class="relative w-96 max-w-full">
        <Icon
          name="ph:magnifying-glass"
          class="w-4 h-4 absolute start-3 top-2.5 text-slate-400"
        />
        <input
          type="text"
          placeholder="Search companies, bookings, users..."
          class="w-full ps-9 pe-8 py-1.5 rounded-lg border text-xs outline-none transition-colors bg-slate-50 dark:bg-[#0A101D] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0A101D] focus:border-indigo-600 dark:focus:border-indigo-500"
        />
        <span
          class="absolute end-2.5 top-1.5 text-xs font-mono text-slate-400"
          >/</span
        >
      </div>
    </div>

    <!-- ─── Right: notifications, toggles, org ─── -->
    <div class="flex items-center gap-3 shrink-0">
      <button
        type="button"
        class="relative p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        title="Notifications"
      >
        <Icon name="ph:bell" class="w-4 h-4" />
        <span
          class="absolute top-1.5 end-1.5 w-2 h-2 bg-indigo-500 rounded-full"
        ></span>
      </button>

      <!-- Theme & Locale toggles from @otobisi/ui -->
      <div class="flex items-center gap-1">
        <LazyVToggleLocale />

        <LazyVToggleTheme />
      </div>

      <div class="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-0.5" />

      <!-- Org / User Menu -->
      <div ref="userMenuRef" class="relative">
        <button
          type="button"
          class="flex items-center gap-2 ps-2 pe-1 py-1 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-start"
          @click="showUserMenu = !showUserMenu"
        >
          <div
            class="w-6 h-6 rounded-md bg-[#5D5FEF] text-white flex items-center justify-center text-[10px] font-bold"
          >
            SA
          </div>
          <span class="hidden sm:inline font-mono text-[11px]"
            >Otobisi Platform</span
          >
          <Icon name="ph:caret-down" class="w-3 h-3 text-slate-400" />
        </button>

        <!-- Dropdown Menu -->
        <div
          v-if="showUserMenu"
          class="absolute end-0 mt-2 w-52 rounded-2xl bg-white dark:bg-[#131D2F] border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 animate-fade-in"
        >
          <div
            class="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1"
          >
            <p class="text-xs font-bold text-slate-900 dark:text-white">
              Karim El-Masry
            </p>
            <p class="text-[11px] text-slate-400 truncate font-mono">
              karim@otobisi.eg
            </p>
          </div>
          <nuxt-link-locale
            v-for="link in menuLinks"
            :key="link.to"
            :to="link.to"
            class="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
            @click="showUserMenu = false"
          >
            <Icon :name="link.icon" class="w-4 h-4 text-slate-400" />
            {{ link.label }}
          </nuxt-link-locale>
          <div class="my-1 border-t border-slate-100 dark:border-slate-800" />
          <nuxt-link-locale
            to="/auth/login"
            class="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            @click="showUserMenu = false"
          >
            <Icon name="ph:sign-out-bold" class="w-4 h-4" />
            Sign Out
          </nuxt-link-locale>
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
const { toggleMobile } = useSuperAdminSidebar();

const showUserMenu = ref(false);
const userMenuRef = ref<HTMLElement | null>(null);

const menuLinks = [
  { label: "My Profile", icon: "ph:user-circle-bold", to: "/profile" },
  { label: "Platform Settings", icon: "ph:sliders-bold", to: "/settings" },
];

// Close the menu on any click outside it
onClickOutside(userMenuRef, () => (showUserMenu.value = false));
</script>
