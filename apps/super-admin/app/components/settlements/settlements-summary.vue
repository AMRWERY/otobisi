<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <VStatCard
      wide
      label="Total owed this period"
      value="18,420,500"
      unit="EGP"
      footer="Due May 18"
    />
    <VStatCard
      wide
      label="Total paid this period"
      value="24,429,900"
      unit="EGP"
      :delta="12.4"
      footer="vs last period"
    />
  </div>
</template>

<script lang="ts" setup>

</script>