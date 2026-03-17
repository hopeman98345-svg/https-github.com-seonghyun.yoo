"use client"

import * as React from "react"
import { useLocalStorageState } from "@/lib/use-local-storage-state"

export type IngredientPrice = {
  name: string
  price: number
  trend: "up" | "down" | "stable"
  changePct: number
}

type BudgetState = {
  weeklyBudget: number
  usedBudget: number
  ingredients: IngredientPrice[]
}

type BudgetContextValue = BudgetState & {
  remainingBudget: number
  budgetPercentage: number
  setWeeklyBudget: (value: number) => void
  setUsedBudget: (value: number) => void
}

const STORAGE_KEY = "nutritrack.budget.v1"

function seedState(): BudgetState {
  return {
    weeklyBudget: 47500,
    usedBudget: 32800,
    ingredients: [
      { name: "닭가슴살 (500g)", price: 8900, trend: "down", changePct: -5 },
      { name: "귀리 (1kg)", price: 6500, trend: "stable", changePct: 0 },
      { name: "아보카도 (3개)", price: 9800, trend: "up", changePct: 3 },
      { name: "계란 (30구)", price: 7200, trend: "down", changePct: -2 },
      { name: "그릭요거트 (500g)", price: 5400, trend: "stable", changePct: 0 },
    ],
  }
}

const BudgetContext = React.createContext<BudgetContextValue | null>(null)

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useLocalStorageState<BudgetState>(STORAGE_KEY, {
    defaultValue: seedState(),
  })

  const remainingBudget = React.useMemo(
    () => Math.max(state.weeklyBudget - state.usedBudget, 0),
    [state.weeklyBudget, state.usedBudget],
  )

  const budgetPercentage = React.useMemo(() => {
    if (state.weeklyBudget <= 0) return 0
    return Math.min(100, Math.max(0, (state.usedBudget / state.weeklyBudget) * 100))
  }, [state.usedBudget, state.weeklyBudget])

  const setWeeklyBudget = React.useCallback(
    (value: number) => {
      const v = Math.max(0, Math.round(Number(value) || 0))
      setState((prev) => ({ ...prev, weeklyBudget: v }))
    },
    [setState],
  )

  const setUsedBudget = React.useCallback(
    (value: number) => {
      const v = Math.max(0, Math.round(Number(value) || 0))
      setState((prev) => ({ ...prev, usedBudget: v }))
    },
    [setState],
  )

  const value = React.useMemo<BudgetContextValue>(
    () => ({
      ...state,
      remainingBudget,
      budgetPercentage,
      setWeeklyBudget,
      setUsedBudget,
    }),
    [state, remainingBudget, budgetPercentage, setWeeklyBudget, setUsedBudget],
  )

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
}

export function useBudget() {
  const ctx = React.useContext(BudgetContext)
  if (!ctx) throw new Error("useBudget must be used within BudgetProvider")
  return ctx
}

