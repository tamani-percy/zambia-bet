<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useAutoAnimate } from '@formkit/auto-animate/vue';
import type { OddsCardInterface } from '@/services/interfaces/BetInterface.ts';
import { TagType } from '@/services/interfaces/BetInterface.ts';
import events from '@/services/data/events.json';
import router from '@/router';

const page = ref(1);
const pageSize = 10;

const filterKeys = ['ALL', ...Object.values(TagType)] as const;
const activeFilter = ref<typeof filterKeys[number]>('ALL');

// AutoAnimate ref
const [parent] = useAutoAnimate();

const filteredEvents = computed(() => {
  if (activeFilter.value === 'ALL') return events;
  return events.filter(e => e.tag?.type === activeFilter.value);
});

const pagedEvents = computed(() => {
  const start = (page.value - 1) * pageSize;
  return filteredEvents.value.slice(start, start + pageSize);
});

const totalPages = computed(() =>
    Math.ceil(filteredEvents.value.length / pageSize)
);

watch(activeFilter, () => {
  page.value = 1;
});

const goToBet = async (oddCard: OddsCardInterface) => {
  return router.push({
    name: 'bet',
    params: { id: oddCard.id },
    state: { odd: oddCard }
  });
};
</script>

<template>
  <div class="mt-10 mb-2">
    <h1 class="inline-flex text-xl text-white items-center font-bold w-fit">
      <UIcon name="i-lucide-flame" class="text-red-500"/> &nbsp;
      Daily Zambian Odds
    </h1>
  </div>

  <!-- Filter Buttons -->
  <div class="flex flex-wrap gap-2 mt-6 mb-6">
    <UButton
         class="text-white"
        v-for="filter in filterKeys"
        :key="filter"
        :color="activeFilter === filter ? 'primary' : 'gray'"
        :variant="activeFilter === filter ? 'solid' : 'soft'"
        @click="activeFilter = filter"
    >
      {{ filter }}
    </UButton>
  </div>

  <!-- Bet Cards with Animation -->
  <div ref="parent" class="flex flex-row gap-4 flex-wrap">
    <BetCard
        v-for="oddCard in pagedEvents"
        :key="oddCard.id"
        :odds-card="oddCard"
        @click="goToBet(oddCard)"
    />
  </div>

  <!-- Empty State -->
  <div v-if="filteredEvents.length === 0" class="text-center py-8 text-gray-400">
    No events found for {{ activeFilter }}
  </div>

  <!-- Pagination -->
  <div v-if="totalPages > 1" class="w-full flex items-center justify-center mt-6 gap-3">
    <UButton
        icon="i-lucide-chevron-left"
        :disabled="page === 1"
        @click="page--"
    />
    <span class="text-gray-400 text-sm">
      Page {{ page }} / {{ totalPages }}
    </span>
    <UButton
        icon="i-lucide-chevron-right"
        :disabled="page === totalPages"
        @click="page++"
    />
  </div>
</template>