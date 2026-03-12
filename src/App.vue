<template>
  <div class="bg-[#102216] w-full h-screen flex flex-col">
    <UApp>
      <div
          class="bg-[#102216] w-full justify-between flex border-b h-14 items-center px-6 py-10 fixed top-0 left-0 right-0 z-50">
        <div class="inline-flex items-center">
          <a href="/" class="inline-flex items-center">
            <Layers class="text-[#0cfa5c]"/> &nbsp;
            <h1 class="text-white text-2xl font-bold">Zambia <span class="text-[#0cfa5c]">Bet</span></h1>
          </a>
          <UInput icon="i-lucide-search" size="md" color="primary" variant="soft" class="ms-14"
                  placeholder="Search events, sports..."/>
        </div>
        <div>
          <UNavigationMenu :items="headerItems" class="w-full justify-center gap-8">
            <template #balance="{ item }">
              <UDropdownMenu :content="item.content" :items="item.items">
                <UButton size="lg" color="primary" label="ZMW 50,000.00" trailing-icon="i-lucide-chevron-down"/>
              </UDropdownMenu>
            </template>
            <template #avatar="{ item }">
              <UDropdownMenu :content="item.content" :items="item.items">
                <UAvatar :src="item.link" size="xl"/>
              </UDropdownMenu>
            </template>
          </UNavigationMenu>
        </div>
      </div>

      <div class="flex w-full pt-14">
        <UNavigationMenu
            class="w-[200px] py-5 h-[calc(100vh-56px)] border-r border-[#1a3a2a] overflow-y-auto"
            orientation="vertical"
            :items="sideBarItems"
            :model-value="$route.path"
        >
          <template #sidebar-items="{ item }">
            <div class="flex flex-col w-full gap-2 p-3">
              <UButton
                  v-for="sidebarItem in item.items"
                  :key="sidebarItem.label"
                  class="w-full justify-start hover:bg-[#0cfa5c]/10 transition-colors duration-200"
                  size="lg"
                  variant="ghost"
                  color="primary"
                  :label="sidebarItem.label"
                  :icon="sidebarItem.icon"
              />
            </div>
          </template>
        </UNavigationMenu>
        <div class="flex-1 h-[calc(100vh-56px)] overflow-auto bg-[#102216] py-10 px-5 ">
          <RouterView/>
        </div>
      </div>
    </UApp>
  </div>
</template>

<script setup lang="ts">
import {Layers} from "lucide-vue-next"
import type {DropdownMenuItem, NavigationMenuItem} from '@nuxt/ui'
import {computed, Ref, ref} from "vue";
import {useRoute} from "vue-router";
import router from "@/router";

const route = useRoute()

const isDepositWithdrawDialogVisible:Ref<boolean> = ref<boolean>(false)

const headerItems = ref<NavigationMenuItem[]>([
  [{
    label: 'Live',
    icon: 'i-lucide-tv',
    to: 'https://github.com/nuxt/ui'
  },
    {
      label: 'Jackpot',
      icon: 'i-lucide-coins',
      to: 'https://github.com/nuxt/ui'
    },
    {
      label: 'Promotions',
      icon: 'i-lucide-gift',
      to: 'https://github.com/nuxt/ui'
    },
    {
      label: 'Support',
      icon: 'i-lucide-phone',
      to: 'https://github.com/nuxt/ui'
    },
  ],
  [
    {
      slot: 'balance' as const,
      as: 'span',
      class: 'p-0',
      items: [
        {
          label: 'Deposit/Withdraw',
          icon: 'i-lucide-banknote',
          onClick() {
            router.push("/deposit/withdraw")
          }
        }
      ] satisfies DropdownMenuItem[]
    },
  ],
  [{
    slot: 'avatar' as const,
    link: "https://github.com/benjamincanac.png",
    as: 'span',
    class: 'p-0',
    items: [
      {
        label: 'Log out',
        icon: 'i-lucide-log-out',
        to: '/docs/composables'
      }
    ] satisfies DropdownMenuItem[]
  },]
])

const sideBarItems = computed<NavigationMenuItem[][]>(() => [
  [
    {
      slot: 'sidebar-items' as const,
      as: 'span',
      class: 'p-0',
      items: [
        {
          label: 'Home',
          icon: 'i-lucide-house',
          to: {name: 'home'},
          active: route.path === '/home'
        },
        {
          label: 'Fuel Price',
          icon: 'i-lucide-fuel',
          to: {name: 'fuel'},
          active: route.path === '/fuel'
        },
        {
          label: 'Maize Yield',
          icon: 'i-lucide-tractor',
          to: {name: 'maize'},
          active: route.path === '/maize'
        },
        {
          label: 'ZPL Football',
          icon: 'i-lucide-volleyball',
          to: {name: 'football'},
          active: route.path === '/football'
        },
        {
          label: 'Weather',
          icon: 'i-lucide-cloud',
          to: {name: 'weather'},
          active: route.path === '/weather'
        },
        {
          label: 'Politics',
          icon: 'i-lucide-landmark',
          to: {name: 'politics'},
          active: route.path === '/politics'
        },
      ]
    },
  ],
])
</script>

<style>
body, html, #app {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
}
</style>