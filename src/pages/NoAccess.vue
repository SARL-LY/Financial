<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ShieldX, LogOut, ArrowLeft } from 'lucide-vue-next'
import Button from '@/components/common/Button.vue'
import { MODULES } from '@/config/modules'
import { useAuthStore } from '@/stores/authStore'
import { useToastStore } from '@/stores/toastStore'

const authStore = useAuthStore()
const toastStore = useToastStore()
const router = useRouter()

const hasAnyAccess = computed(() => MODULES.some((module) => authStore.canAccess(module.key)))

async function handleSignOut() {
  try {
    await authStore.signOut()
    router.replace('/login')
  } catch {
    toastStore.error('Could not sign out.')
  }
}
</script>

<template>
  <div class="mx-auto mt-10 max-w-lg">
    <div class="card p-8 text-center">
      <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300">
        <ShieldX :size="28" />
      </span>
      <h2 class="mt-5 font-display text-xl font-semibold text-ink-900 dark:text-ink-50">
        No access
      </h2>
      <p class="mt-2 text-sm text-ink-500 dark:text-ink-400">
        Your account does not currently have access to any modules. Contact an administrator to request permissions.
      </p>

      <div class="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
        <Button
          v-if="hasAnyAccess"
          variant="secondary"
          @click="router.push('/')"
        >
          <ArrowLeft :size="16" />
          Back to app
        </Button>
        <Button
          variant="danger"
          :disabled="authStore.loading"
          @click="handleSignOut"
        >
          <LogOut :size="16" />
          Sign Out
        </Button>
      </div>
    </div>
  </div>
</template>
