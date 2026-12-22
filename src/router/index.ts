import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { MODULES } from '@/config/modules'
import { useAuthStore } from '@/stores/authStore'
import type { ModuleKey } from '@/types'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('@/pages/Login.vue') },
    {
      path: '/',
      component: DefaultLayout,
      children: [
        { path: '', redirect: '/dashboard' },
        { path: 'dashboard', name: 'dashboard', component: () => import('@/pages/Dashboard.vue'), meta: { module: 'dashboard' } },
        { path: 'transactions', name: 'transactions', component: () => import('@/pages/Transactions.vue'), meta: { module: 'transactions' } },
        { path: 'income', name: 'income', component: () => import('@/pages/Income.vue'), meta: { module: 'income' } },
        { path: 'expenses', name: 'expenses', component: () => import('@/pages/Expenses.vue'), meta: { module: 'expenses' } },
        { path: 'budgets', name: 'budgets', component: () => import('@/pages/Budgets.vue'), meta: { module: 'budgets' } },
        { path: 'reports', name: 'reports', component: () => import('@/pages/Reports.vue'), meta: { module: 'reports' } },
        { path: 'categories', name: 'categories', component: () => import('@/pages/Categories.vue'), meta: { module: 'categories' } },
        { path: 'settings', name: 'settings', component: () => import('@/pages/Settings.vue'), meta: { module: 'settings' } },
        { path: 'admin', name: 'admin', component: () => import('@/pages/Admin.vue'), meta: { requiresAdmin: true } },
        { path: 'no-access', name: 'no-access', component: () => import('@/pages/NoAccess.vue') },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
  ],
})

function firstAccessibleRoute() {
  const authStore = useAuthStore()
  return MODULES.find((module) => authStore.canAccess(module.key))?.route ?? '/no-access'
}

router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  if (!authStore.initialized) {
    await authStore.initialize()
  }

  if (to.path === '/login' && authStore.isAuthenticated) {
    return { path: firstAccessibleRoute() }
  }

  if (to.path !== '/login' && !authStore.isAuthenticated) {
    return { path: '/login', query: to.fullPath !== '/' ? { redirect: to.fullPath } : undefined }
  }

  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return { path: firstAccessibleRoute() }
  }

  const moduleKey = to.meta.module as ModuleKey | undefined
  if (moduleKey && !authStore.canAccess(moduleKey)) {
    return { path: firstAccessibleRoute() }
  }

  return true
})

export default router
