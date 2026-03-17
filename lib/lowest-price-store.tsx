"use client"

import * as React from "react"
import { useLocalStorageState } from "@/lib/use-local-storage-state"
import seedData from "@/data/lowest-price.json"

export type LowestPriceIngredient = {
  name: string
  unit: string
  minPrice: number
  avgPrice: number
  maxPrice: number
  trend: "up" | "down" | "stable"
  changePct: number
  topStore: {
    storeName: string
    productName: string
    productUrl: string
  }
}

export type LowestPriceState = {
  updatedAt: string
  currency: string
  weeklyBudget: number
  weeklySpendByDay: { day: string; spent: number }[]
  ingredients: LowestPriceIngredient[]
}

type LowestPriceContextValue = LowestPriceState

const STORAGE_KEY = "nutritrack.lowest-price.v1"

const LowestPriceContext = React.createContext<LowestPriceContextValue | null>(null)

export function LowestPriceProvider({ children }: { children: React.ReactNode }) {
  const [state] = useLocalStorageState<LowestPriceState>(STORAGE_KEY, {
    defaultValue: seedData as LowestPriceState,
  })

  return <LowestPriceContext.Provider value={state}>{children}</LowestPriceContext.Provider>
}

export function useLowestPrice() {
  const ctx = React.useContext(LowestPriceContext)
  if (!ctx) throw new Error("useLowestPrice must be used within LowestPriceProvider")
  return ctx
}

