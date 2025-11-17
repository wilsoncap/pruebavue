import { createRouter, createWebHistory } from 'vue-router'

import adminRoutes from '@/modules/admin/router/index';
import authRoutes from '@/modules/auth/router/index';
import publicRoutes from '@/modules/public/router/index';
import {authGuard} from './guards/authGuard';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/public/PublicLayout.vue'),
      children: publicRoutes
    },
    {
      path: '/auth',
      meta: {requiresGuest: true},// meta data para los guard
      component: () => import('@/layouts/auth/AuthLayout.vue'),
      children: authRoutes
    },
    {
      path: '/admin',
      meta: {requiresAuth: true},// meta data para los guard
      component: () => import('@/layouts/admin/AdminLayout.vue'),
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

router.beforeEach(authGuard)

export default router
