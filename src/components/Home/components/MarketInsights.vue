<script setup lang="ts">
import {computed} from 'vue'
import winners from "@/services/data/winners.json"
import {BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip} from 'chart.js'
import {Bar} from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const data = {
  labels: [
    'MON',
    'TUE',
    'WED',
    'THU (TODAY)',
  ],
  datasets: [
    {
      label: '% Increase',
      backgroundColor: '#0df259',
      data: [40, 20, 12, 78]
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false
}

const MAX_VISIBLE = 3

const infiniteWinners = computed(() => {
  const repeated = []
  for (let i = 0; i < MAX_VISIBLE; i++) {
    repeated.push(...winners)
  }
  return repeated
})
</script>

<template>
  <div class="gap-2 flex items-center mt-5">
    <div class="w-2/3">
      <h1 class="inline-flex text-xl text-white items-center font-bold w-fit">
        <UIcon name="i-lucide-trending-up" class="text-orange-500"/> &nbsp;
        Daily Zambian Odds
      </h1>
      <UCard class="bg-[#0d3d1f] h-[400px]">
        <template #header>
          <div class="flex justify-between w-full">
            <h1 class="font-bold text-xl text-white">Maize Prices (Lusaka Grain Market)</h1>
            <h1 class="text-green-400 font-bold text-base">+4.2% This Week</h1>
          </div>
        </template>
        <div class="h-[300px]">
          <Bar :data="data" :options="options"/>
        </div>
      </UCard>
    </div>

    <div class="w-1/3">
      <h1 class="inline-flex text-xl text-white items-center font-bold w-fit">
        Top Winners
      </h1>
      <div class="h-[400px] overflow-hidden">
        <div class="animate-scroll flex flex-col gap-2">
          <WinnerCard v-for="winner in infiniteWinners" :key="`${winner.names}-${winner.wonOn}`" :winner="winner"/>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes scroll {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(calc(-100% / 3));
  }
}

.animate-scroll {
  animation: scroll 30s linear infinite;
}
</style>