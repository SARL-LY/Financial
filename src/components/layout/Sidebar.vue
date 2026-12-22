<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ShieldCheck, DollarSign } from 'lucide-vue-next'
import { MODULES } from '@/config/modules'
import { useAuthStore } from '@/stores/authStore'

defineProps<{ collapsed: boolean }>()
const emit = defineEmits<{ 'toggle-collapse': [] }>()
const route = useRoute()
const authStore = useAuthStore()

const nav = computed(() => {
  const items = MODULES
    .filter((module) => authStore.canAccess(module.key))
    .map((module) => ({ to: module.route, label: module.label, icon: module.icon }))
  if (authStore.isAdmin) {
    items.push({ to: '/admin', label: 'User Management', icon: ShieldCheck })
  }
  return items
})

function isActive(to: string) {
  return route.path.startsWith(to)
}
</script>

<template>
  <aside
    class="hidden md:flex h-screen sticky top-0 self-start flex-col shrink-0 border-r border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 transition-all duration-200"
    :class="collapsed ? 'w-[76px]' : 'w-64'"
  >
    <div class="h-16 flex items-center gap-2.5 px-5 border-b border-ink-100 dark:border-ink-800">
      <button
        class="h-8 w-10 rounded-lg bg-ink-900 dark:bg-ink-100 flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        aria-label="Toggle sidebar"
        @click="emit('toggle-collapse')"
      >
        <DollarSign :size="28" class="text-income" />
      </button>
      <span v-if="!collapsed" class="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
        Financial
      </span>
    </div>

    <nav class="flex-1 py-4 px-3 space-y-1">
      <RouterLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
        :class="
          isActive(item.to)
            ? 'bg-ink-900 text-white dark:bg-ink-100 dark:text-ink-900'
            : 'text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800'
        "
      >
        <component :is="item.icon" :size="18" class="shrink-0" />
        <span v-if="!collapsed">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
