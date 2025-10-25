import { createRouter, createWebHistory } from 'vue-router'

import adminRoutes from '@/modules/admin/router/index';
import authRoutes from '@/modules/auth/router/index';
import publicRoutes from '@/modules/public/router/index';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/modules/public/views/PublicView.vue'),
      children: publicRoutes
    },
    {
      path: '/auth',
      children: authRoutes
    },
    {
      path: '/admin',
      children: adminRoutes
    },








    /*{
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },*/
  ],
})

export default router
