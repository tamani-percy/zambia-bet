<script setup lang="ts">
import {computed, ref} from "vue";
import type {OddsCardInterface} from "@/services/interfaces/BetInterface.ts";

const props = defineProps<{
  oddsCard: OddsCardInterface
}>()

const gridColsClass = computed(() => {
  const count = props.oddsCard.oddsCardCondition.length
  return count >= 3 ? 'grid-cols-3' : 'grid-cols-2'
})

</script>

<template>
    <UCard
        class="w-full max-w-[300px] bg-[#0d3d1f] border border-[#1a5a35]
               rounded-lg hover:cursor-pointer hover:bg-[#0d3d11]"
    >
      <!-- HEADER -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-3">
          <UBadge
              size="sm"
              :color="props.oddsCard.badgeColor"
              :icon="props.oddsCard.badgeIcon"
          />

          <div>
            <h3 class="text-white text-sm font-semibold leading-tight">
              {{ props.oddsCard.eventName }}
            </h3>
            <p class="text-gray-400 text-xs">
              {{ props.oddsCard.eventTime }}
            </p>
          </div>
        </div>

        <span
            v-if="props.oddsCard.live"
            class="text-red-500 text-xs font-bold flex items-center gap-1"
        >
          <span class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          LIVE
        </span>
      </div>

      <!-- ODDS -->
      <div :class="['grid gap-2', gridColsClass]">
        <button
            v-for="(condition, index) in props.oddsCard.oddsCardCondition"
            :key="index"
            class="bg-[#0a2815] border border-[#1a4a2f] rounded-md py-3
                   flex flex-col items-center justify-center
                   hover:border-[#0cfa5c] transition"
        >
          <span class="text-gray-400 text-[10px] uppercase">
            {{ condition.condition }}
          </span>
          <span class="text-[#0cfa5c] text-lg font-semibold">
            {{ condition.odds.toFixed(2) }}
          </span>
        </button>
      </div>
    </UCard>
</template>

<style scoped>
div {
  transition: border-color 0.2s ease;
}
</style>