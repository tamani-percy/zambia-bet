<script setup lang="ts">
import type {BreadcrumbItem} from '@nuxt/ui'
import {onMounted, Ref, ref} from "vue";
import type {OddsCardInterface} from "@/services/interfaces/BetInterface.ts";

const bet: Ref<OddsCardInterface | undefined> = ref<OddsCardInterface | undefined>()

const items = ref<BreadcrumbItem[]>([
  {
    label: 'HOME',
    to: '/'
  },
  {
    label: history.state.odd?.eventName,
  }
])

onMounted(() => {
  bet.value = history.state.odd
})
</script>

<template>
  <div>
    <UBreadcrumb :items="items"/>
    <div v-if="bet" class="flex flex-col mt-10">
      <h1 class="text-2xl text-white font-bold">{{ bet.eventName }}</h1>
      <p class="text-white">{{ bet.eventDescription }}</p>
    </div>
    <UProgress v-else animation="swing"/>
  </div>
</template>

<style scoped>

</style>