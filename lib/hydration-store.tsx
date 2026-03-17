"use client"

import * as React from "react"
import { useLocalStorageState } from "@/lib/use-local-storage-state"

type HydrationState = {
  glasses: number
  totalGlasses: number
}

type HydrationContextValue = HydrationState & {
  setGlasses: (glasses: number) => void
}

const STORAGE_KEY = "nutritrack.hydration.v1"

const HydrationContext = React.createContext<HydrationContextValue | null>(null)

export function HydrationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useLocalStorageState<HydrationState>(STORAGE_KEY, {
    defaultValue: { glasses: 5, totalGlasses: 8 },
  })

  const setGlasses = React.useCallback(
    (glasses: number) => {
      const next = Math.max(0, Math.min(state.totalGlasses, Math.round(glasses)))
      setState((prev) => ({ ...prev, glasses: next }))
    },
    [setState, state.totalGlasses],
  )

  const value = React.useMemo<HydrationContextValue>(
    () => ({ ...state, setGlasses }),
    [state, setGlasses],
  )

  return <HydrationContext.Provider value={value}>{children}</HydrationContext.Provider>
}

export function useHydration() {
  const ctx = React.useContext(HydrationContext)
  if (!ctx) throw new Error("useHydration must be used within HydrationProvider")
  return ctx
}

