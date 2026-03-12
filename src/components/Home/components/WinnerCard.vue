<script setup lang="ts">

interface WinnerCardInterface {
  names: string,
  wonOn: string,
  amount: number
}

const props = defineProps<{
  winner: WinnerCardInterface
}>()

</script>

<template>
<div class=" max-w-[400px] p-1">
  <UCard class="bg-[#1c2d21] h-[100px]">
    <div class="grid grid-cols-2 w-full gap-2">
      <div class="flex flex-row gap-3">
        <UAvatar icon="i-lucide-circle-user" size="lg"/>
        <div class="flex flex-col">
          <h1 class="font-bold text-base text-white">{{ props.winner.names }}</h1>
          <p class="text-gray-400">{{ props.winner.wonOn }}</p>
        </div>
      </div>
      <h1 class="font-bold text-green-400 text-center">+ZMW {{ props.winner.amount }}</h1>
    </div>
    <template #footer>
    </template>
  </UCard>
</div>
</template>

<style scoped>

</style>