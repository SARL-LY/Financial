<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Plus } from 'lucide-vue-next'
import TransactionFilters from '@/components/transactions/TransactionFilters.vue'
import TransactionTable from '@/components/transactions/TransactionTable.vue'
import TransactionModal from '@/components/transactions/TransactionModal.vue'
import TableSkeleton from '@/components/common/TableSkeleton.vue'
import Button from '@/components/common/Button.vue'
import { useAuthStore } from '@/stores/authStore'
import { useTransactionStore } from '@/stores/transactionStore'

const authStore = useAuthStore()
const transactionStore = useTransactionStore()
const addOpen = ref(false)

onMounted(() => {
  transactionStore.resetFilters()
})
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div>
        <h2 class="font-display text-xl font-semibold text-ink-900 dark:text-ink-50">
          Transaction Overview
        </h2>
        <p class="text-sm text-ink-500 dark:text-ink-400 mt-0.5">
          View, manage, and track all your income and expense transactions in one place.
        </p>
        <p class="text-sm text-ink-500 dark:text-ink-400 mt-2">
          {{ transactionStore.transactions.length }} total transactions
        </p>
      </div>
      <Button
        v-if="authStore.canWrite('transactions')"
        class="w-full justify-center sm:w-auto"
        @click="addOpen = true"
      >
        <Plus :size="16" /> Add Transaction
      </Button>
    </div>

    <TransactionFilters />

    <TableSkeleton
      v-if="transactionStore.loading && !transactionStore.loaded"
      :rows="5"
    />
    <TransactionTable
      v-else
      :transactions="transactionStore.filtered"
      module-key="transactions"
    />

    <TransactionModal
      v-if="authStore.canWrite('transactions')"
      :open="addOpen"
      mode="create"
      @close="addOpen = false"
    />
  </div>
</template>
