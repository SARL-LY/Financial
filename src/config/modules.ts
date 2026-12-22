import type { Component } from 'vue'
import {
  LayoutDashboard,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  BarChart3,
  Tags,
  Settings as SettingsIcon,
} from 'lucide-vue-next'
import type { ModuleKey } from '@/types'

export interface ModuleDefinition {
  key: ModuleKey
  label: string
  description: string
  route: string
  icon: Component
}

export const MODULES: ModuleDefinition[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    description: 'View financial overview, charts, and recent activity.',
    route: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    key: 'transactions',
    label: 'Transactions',
    description: 'View, add, edit, and delete all transactions.',
    route: '/transactions',
    icon: ArrowLeftRight,
  },
  {
    key: 'income',
    label: 'Income',
    description: 'Track and manage income sources.',
    route: '/income',
    icon: TrendingUp,
  },
  {
    key: 'expenses',
    label: 'Expenses',
    description: 'Track and manage spending.',
    route: '/expenses',
    icon: TrendingDown,
  },
  {
    key: 'budgets',
    label: 'Budgets',
    description: 'Create and manage monthly spending limits.',
    route: '/budgets',
    icon: PiggyBank,
  },
  {
    key: 'reports',
    label: 'Reports',
    description: 'View financial reports and export summaries.',
    route: '/reports',
    icon: BarChart3,
  },
  {
    key: 'categories',
    label: 'Categories',
    description: 'Create and manage income and expense categories.',
    route: '/categories',
    icon: Tags,
  },
  {
    key: 'settings',
    label: 'Settings',
    description: 'Manage profile, preferences, and notifications.',
    route: '/settings',
    icon: SettingsIcon,
  },
]
