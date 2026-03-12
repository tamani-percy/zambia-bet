<script setup lang="ts">
import {ref} from "vue";

const data = ref([
  {
    'TRANSACTION ID': 'TXN-4600',
    'DATE': '2024-03-11T15:30:00',
    'DESCRIPTION': 'Weather Event: Lusaka Rain Probability',
    'AMOUNT': '+ ZMW 450.22'
  },
  {
    'TRANSACTION ID': 'TXN-4599',
    'DATE': '2024-03-11T10:10:00',
    'DESCRIPTION': 'Airtel Money (097*****56)',
    'AMOUNT': '+ ZMW 1,000.22'
  },
  {
    'TRANSACTION ID': 'TXN-4598',
    'DATE': '2024-03-11T08:50:00',
    'DESCRIPTION': 'Bank Transfer to ZANACO',
    'AMOUNT': '- ZMW 500.22'
  },
  {
    'TRANSACTION ID': 'TXN-4597',
    'DATE': '2024-03-10T19:45:00',
    'DESCRIPTION': 'Daily Event: Petrol Price Adjustment',
    'AMOUNT': '+ ZMW 2,300.00'
  }
])
</script>

<template>
  <div class="mt-10">
    <h1 class="inline-flex text-xl text-orange-200 items-center font-bold w-fit">
      <UIcon name="i-lucide-history" class=" rounded-full text-orange-500 w-6 h-6"/> &nbsp;
      Transaction History
    </h1>
    <UCard variant="outline" class="bg-[#17291d]">
      <UTable :data="data">
        <template #header="{item}">
          {{ item }}
        </template>

      </UTable>
    </UCard>
  </div>
</template>
