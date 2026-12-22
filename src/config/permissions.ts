import type { ModuleKey, PermissionLevel, UserPermissions } from '@/types'

export const MODULE_KEYS: ModuleKey[] = [
  'dashboard',
  'transactions',
  'income',
  'expenses',
  'budgets',
  'reports',
  'categories',
  'settings',
]

export const PERMISSION_LEVELS: PermissionLevel[] = ['none', 'view', 'full']

export const PERMISSION_LEVEL_OPTIONS: { value: PermissionLevel; label: string; description: string }[] = [
  { value: 'none', label: 'No access', description: 'Hide the module and block its route.' },
  { value: 'view', label: 'View', description: 'Can view data but cannot create, edit, or delete.' },
  { value: 'full', label: 'Full', description: 'Can view and manage all data in the module.' },
]

export function createDefaultPermissions(): UserPermissions {
  return MODULE_KEYS.reduce((permissions, key) => {
    permissions[key] = 'full'
    return permissions
  }, {} as UserPermissions)
}

export function isModuleKey(value: string): value is ModuleKey {
  return (MODULE_KEYS as string[]).includes(value)
}

export function isPermissionLevel(value: string): value is PermissionLevel {
  return (PERMISSION_LEVELS as string[]).includes(value)
}

/** Builds a complete permission map, filling missing/invalid modules with 'full'. */
export function normalizePermissions(
  input?: Partial<Record<string, string>> | null,
): UserPermissions {
  const permissions = createDefaultPermissions()
  if (!input) return permissions

  for (const [key, value] of Object.entries(input)) {
    if (isModuleKey(key) && typeof value === 'string' && isPermissionLevel(value)) {
      permissions[key] = value
    }
  }
  return permissions
}
