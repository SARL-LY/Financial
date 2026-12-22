<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { ShieldCheck, Info } from 'lucide-vue-next'
import Modal from '@/components/common/Modal.vue'
import Button from '@/components/common/Button.vue'
import { MODULES } from '@/config/modules'
import {
  PERMISSION_LEVEL_OPTIONS,
  createDefaultPermissions,
  normalizePermissions,
} from '@/config/permissions'
import type { ModuleKey, PermissionLevel, UserPermissions, UserRecord } from '@/types'

const props = defineProps<{ open: boolean; user: UserRecord | null; saving?: boolean }>()
const emit = defineEmits<{ save: [permissions: UserPermissions]; close: [] }>()

const form = reactive<UserPermissions>(createDefaultPermissions())

const isAdmin = computed(() => props.user?.role === 'admin')

watch(
  () => props.user,
  (user) => {
    Object.assign(form, normalizePermissions(user?.permissions))
  },
  { immediate: true },
)

function setLevel(module: ModuleKey, level: PermissionLevel) {
  form[module] = level
}

function applyAll(level: PermissionLevel) {
  for (const module of MODULES) {
    form[module.key] = level
  }
}

function resetDefaults() {
  Object.assign(form, createDefaultPermissions())
}

function submit() {
  emit('save', { ...form })
}

function activeClass(level: PermissionLevel) {
  if (level === 'none') return 'bg-white dark:bg-ink-900 text-expense shadow-sm'
  if (level === 'view') return 'bg-white dark:bg-ink-900 text-amber-600 shadow-sm'
  return 'bg-white dark:bg-ink-900 text-income-dark dark:text-income shadow-sm'
}
</script>

<template>
  <Modal :open="open" title="Manage Permissions" @close="emit('close')">
    <div v-if="user" class="space-y-4">
      <div class="flex items-center gap-3 rounded-xl border border-ink-100 dark:border-ink-800 p-3">
        <span
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-semibold text-white dark:bg-ink-100 dark:text-ink-900"
        >
          {{ (user.fullName || user.email || 'U').slice(0, 2).toUpperCase() }}
        </span>
        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-ink-900 dark:text-ink-50">{{ user.fullName || '—' }}</p>
          <p class="truncate text-xs text-ink-500 dark:text-ink-400">{{ user.email }}</p>
        </div>
        <span
          v-if="isAdmin"
          class="ml-auto inline-flex items-center gap-1 rounded-full bg-income-light px-2.5 py-1 text-xs font-medium text-income-dark dark:bg-income/15 dark:text-income"
        >
          <ShieldCheck :size="12" />
          Admin
        </span>
      </div>

      <div
        v-if="isAdmin"
        class="flex items-start gap-2 rounded-xl bg-ink-50 p-3 text-sm text-ink-600 dark:bg-ink-800/60 dark:text-ink-300"
      >
        <Info :size="16" class="mt-0.5 shrink-0" />
        <p>Admins always have full access to every module. Permissions cannot be restricted for this account.</p>
      </div>

      <div v-else class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">Presets</span>
        <button
          type="button"
          class="rounded-lg border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
          :disabled="saving"
          @click="applyAll('full')"
        >
          Allow all
        </button>
        <button
          type="button"
          class="rounded-lg border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
          :disabled="saving"
          @click="applyAll('view')"
        >
          View only
        </button>
        <button
          type="button"
          class="rounded-lg border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
          :disabled="saving"
          @click="applyAll('none')"
        >
          No access
        </button>
        <button
          type="button"
          class="rounded-lg border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
          :disabled="saving"
          @click="resetDefaults"
        >
          Reset
        </button>
      </div>

      <div class="divide-y divide-ink-100 rounded-xl border border-ink-100 dark:divide-ink-800 dark:border-ink-800">
        <div
          v-for="module in MODULES"
          :key="module.key"
          class="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex min-w-0 items-start gap-3">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300">
              <component :is="module.icon" :size="16" />
            </span>
            <div class="min-w-0">
              <p class="text-sm font-medium text-ink-800 dark:text-ink-100">{{ module.label }}</p>
              <p class="text-xs text-ink-500 dark:text-ink-400">{{ module.description }}</p>
            </div>
          </div>

          <div class="flex shrink-0 self-start rounded-lg bg-ink-100 p-0.5 dark:bg-ink-800 sm:self-auto">
            <button
              v-for="option in PERMISSION_LEVEL_OPTIONS"
              :key="option.value"
              type="button"
              class="rounded-md px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              :class="form[module.key] === option.value ? activeClass(option.value) : 'text-ink-500 hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200'"
              :disabled="saving || isAdmin"
              :title="option.description"
              @click="setLevel(module.key, option.value)"
            >
              {{ option.label }}
            </button>
          </div>
        </div>
      </div>

      <div class="flex justify-end gap-2 pt-1">
        <Button variant="ghost" :disabled="saving" @click="emit('close')">Cancel</Button>
        <Button :disabled="saving || isAdmin" @click="submit">
          <span
            v-if="saving"
            class="inline-block h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
          />
          {{ saving ? 'Saving…' : 'Save Permissions' }}
        </Button>
      </div>
    </div>
  </Modal>
</template>
