<script setup lang="ts">

</script>

<template>
  <div class="flex gap-10">
    <UCard class="w-2/3 bg-gradient-to-br from-[#a8652a] to-[#8b5a1f] border-0 overflow-hidden">
      <div class="flex flex-col h-full p-6 gap-8">
        <div>
          <p class="text-white/80 text-sm font-medium">MAIN WALLET BALANCE</p>
          <h1 class="text-white text-5xl font-bold tracking-tight">ZMW 4,250.00</h1>
        </div>
        <div></div>
        <div></div>
        <div class="flex justify-between items-end gap-4">
          <div>
            <p class="text-white/80 text-sm font-medium">Available for Withdrawal</p>
            <h2 class="text-white text-2xl font-bold">ZMW 3,800.00</h2>
          </div>
          <UButton
              icon="i-lucide-wallet"
              size="lg"
              severity="secondary"
              label="Withdraw Funds"
          />
        </div>
      </div>
    </UCard>
    <UCard class="w-1/3 bg-[#0d3d1f] border border-[#1a5a35]
               rounded-lg hover:cursor-pointer hover:bg-[#0d3d11]">
      <h1 class="inline-flex text-xl text-green-200 items-center font-bold w-fit mb-5">
        <UIcon name="i-lucide-chart-column-big" class="text-green-500"/> &nbsp;
        Quick Stats
      </h1>

      <div class="flex flex-col mb-5">
        <div class="flex justify-between mb-2">
          <h1 class="text-gray-300">Today's Wins</h1>
          <p class="font-bold text-xl text-green-500">+ ZMW 50</p>
        </div>
        <USeparator/>
      </div>
      <div class="flex flex-col mb-5">
        <div class="flex justify-between mb-2">
          <h1 class="text-gray-300">Pending Bets</h1>
          <p class="font-bold text-xl text-white">3 active</p>
        </div>
        <USeparator/>
      </div>
      <div class="flex flex-col mb-5">
        <div class="flex justify-between mb-2">
          <h1 class="text-gray-300">Loyalty Points</h1>
          <p class="font-bold text-xl text-orange-500">840 pts</p>
        </div>
      </div>
      <UBadge label="'Bet on tomorrow's fuel price and win up to 10x your stake!'" variant="outline" size="lg"
              class="p-5 w-full text-wrap"/>
    </UCard>
  </div>
  <div class="mt-10">
    <h1 class="inline-flex text-xl text-green-200 items-center font-bold w-fit mb-5">
      <UIcon name="i-lucide-plus" class="bg-green-500 rounded-full text-black w-6 h-6"/> &nbsp;
      Deposit Funds
    </h1>
    <div class="grid grid-cols-4 gap-10">
      <UCard class=" h-[250px] bg-[#17291d] border border-[#1a5a35]
               rounded-lg hover:cursor-pointer hover:bg-[#17292a]">
        <div class="justify-between flex items-center flex-col">
          <div class="bg-[#ff0000] border-orange-500 rounded-full p-5 h-20 w-20 flex items-center justify-center mb-5">
            <h1 class="text-white font-bold">airtel</h1>
          </div>
          <h1 class="text-white font-bold text-xl">Airtel Money</h1>
          <p class="font-medium text-gray-400 mb-5">Instant Deposit</p>
          <UBadge label="PRIMARY" variant="outline" size="lg"/>
        </div>
      </UCard>
      <UCard class="h-[250px] bg-[#17291d] border border-[#1a5a35]
               rounded-lg hover:cursor-pointer hover:bg-[#17292a]">
        <div class="justify-between flex items-center flex-col">
          <div class="bg-[#ffcb05] border-orange-500 rounded-full p-5 h-20 w-20 flex items-center justify-center mb-5">
            <h1 class="font-bold">mtn</h1>
          </div>
          <h1 class="text-white font-bold text-xl">MTN Money</h1>
          <p class="font-medium text-gray-400 mb-5">Instant Deposit</p>
          <UBadge label="PRIMARY" color="neutral" size="lg"/>
        </div>
      </UCard>
      <UCard class="h-[250px] bg-[#17291d] border border-[#1a5a35]
               rounded-lg hover:cursor-pointer hover:bg-[#17292a]">
        <div class="justify-between flex items-center flex-col">
          <div class="bg-[#22b24c] border-orange-500 rounded-full p-5 h-20 w-20 flex items-center justify-center mb-5">
            <h1 class="text-white font-bold">zamtel</h1>
          </div>
          <h1 class="text-white font-bold text-xl">Zamtel Kwacha</h1>
          <p class="font-medium text-gray-400 mb-5">2-5 min processing</p>
        </div>
      </UCard>
      <UCard class="h-[250px] bg-[#17291d] border border-[#1a5a35]
               rounded-lg hover:cursor-pointer hover:bg-[#17292a]">
        <div class="justify-between flex items-center flex-col">
          <div class="bg-[#2f3f34] rounded-full p-5 h-20 w-20 flex items-center justify-center mb-5">
            <UIcon name="i-lucide-landmark" class="text-white text-3xl"/> &nbsp;
          </div>
          <h1 class="text-white font-bold text-xl">Bank Transfer</h1>
          <p class="font-medium text-gray-400 mb-5">FNB, ZANACO, Stanbic, ABSA, etc.</p>
        </div>
      </UCard>
    </div>
  </div>
  <TransactionHistory/>
</template>

<style scoped>

</style>