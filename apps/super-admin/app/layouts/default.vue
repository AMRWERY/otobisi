<template>
  <div>
    <!-- Fixed to the viewport so <main> is the scroll area (sticky page elements rely on it) -->
    <div
      class="h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0A101D] text-slate-800 dark:text-slate-100 flex font-sans antialiased selection:bg-indigo-500/20"
    >
      <!-- Mobile drawer backdrop -->
      <Transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-300"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isMobileOpen"
          class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          @click="closeMobile"
        />
      </Transition>

      <!-- Sidebar (fixed on mobile, sticky on desktop) -->
      <dashboard-sidebar />

      <!-- Main content area -->
      <div class="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <dashboard-header />

        <!-- Page content -->
        <main ref="mainRef" class="flex-1 overflow-y-auto">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { isMobileOpen, closeMobile } = useSuperAdminSidebar();

// <main> scrolls (not the window), so a route change must reset it by hand
const mainRef = ref<HTMLElement | null>(null);
const route = useRoute();
watch(
  () => route.path,
  () => mainRef.value?.scrollTo({ top: 0 }),
);
</script>