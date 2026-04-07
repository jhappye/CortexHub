import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Tenant {
  id: string
  name: string
  code: string
  plan?: string
}

interface TenantState {
  currentTenant: Tenant | null
  tenants: Tenant[]
  setCurrentTenant: (tenant: Tenant) => void
  switchTenant: (tenantId: string) => void
}

export const useTenantStore = create<TenantState>()(
  persist(
    (set, get) => ({
      currentTenant: null,
      tenants: [],

      setCurrentTenant: (tenant) => {
        localStorage.setItem('tenant_id', tenant.id)
        set({ currentTenant: tenant })
      },

      switchTenant: (tenantId) => {
        const tenant = get().tenants.find((t) => t.id === tenantId)
        if (tenant) {
          set({ currentTenant: tenant })
          localStorage.setItem('tenant_id', tenantId)
        }
      },
    }),
    {
      name: 'tenant-storage',
    }
  )
)