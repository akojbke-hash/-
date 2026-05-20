import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/flash-sale',
    name: 'FlashSale',
    component: () => import('../views/FlashSaleView.vue'),
  },
  {
    path: '/recycling',
    name: 'Recycling',
    component: () => import('../views/RecyclingView.vue'),
  },
  {
    path: '/logistics',
    name: 'Logistics',
    component: () => import('../views/LogisticsView.vue'),
  },
  {
    path: '/market',
    name: 'Market',
    component: () => import('../views/MarketInsight.vue'),
  },
  {
    path: '/account',
    name: 'Account',
    component: () => import('../views/AccountView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
