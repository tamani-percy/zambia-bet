<script setup lang="ts">

</script>

<template>
  <UCard variant="subtle" class="bg-linear-65 from-black to-green-500">
    <template #header>
      <div class="flex flex-col gap-2">
        <UBadge label="Limited Time" color="warning" class="w-fit"/>
        <h1 class="text-5xl italic text-white font-semibold">NATIONAL DAY JACKPOT</h1>
        <p class="text-white">Win up to <span class="text-[#0cfa5c]">ZMW 1,000,000</span> by predicting local market
          prices
          correctly!</p>
        <div class="space-x-4">
          <UButton label="Bet now" color="primary" size="lg"/>
          <UButton label="Rules" color="warning" variant="outline" size="lg"/>
        </div>
      </div>
    </template>

  </UCard>
</template>

<style scoped>

</style>