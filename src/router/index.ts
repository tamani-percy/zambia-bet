import {createRouter, createWebHistory} from 'vue-router'
import HomeView from "@/views/HomeView.vue";
import Bet from "@/components/Bet/Bet.vue";
import DepositWithdraw from "@/components/DepositWithdraw/DepositWithdraw.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
        },
        {
            path: '/bet/:id',
            name: 'bet',
            component: Bet
        },
        {
            path: '/deposit/withdraw',
            name: 'depositWithdraw',
            component: DepositWithdraw
        },
    ],
})

export default router
