"use client"

import * as React from "react"
import { useLocalStorageState } from "@/lib/use-local-storage-state"

export type MealType = "아침" | "점심" | "저녁" | "간식"

export type DietEntry = {
  id: string
  mealType: MealType
  name: string
  caloriesKcal: number
  createdAt: string
}

type DietState = {
  goalCaloriesKcal: number
  entries: DietEntry[]
}

type DietContextValue = DietState & {
  addEntry: (input: { mealType: MealType; name: string; caloriesKcal: number }) => void
  clearEntries: () => void
  totalConsumedCalories: number
  remainingCalories: number
}

const STORAGE_KEY = "nutritrack.diet.v1"

function seedState(): DietState {
  // 기존 UI의 더미 데이터(대시보드 타임라인 + 섭취칼로리 1,460)에 맞춘 초기 시드
  const now = new Date()
  const makeIsoAt = (hhmm: string) => {
    const [hh, mm] = hhmm.split(":").map(Number)
    const d = new Date(now)
    d.setHours(hh, mm, 0, 0)
    return d.toISOString()
  }

  const entries: DietEntry[] = [
    { mealType: "아침", name: "그릭요거트 + 그래놀라", caloriesKcal: 280, createdAt: makeIsoAt("08:30") },
    { mealType: "아침", name: "삶은 계란 2개", caloriesKcal: 140, createdAt: makeIsoAt("08:30") },
    { mealType: "점심", name: "닭가슴살 샐러드", caloriesKcal: 420, createdAt: makeIsoAt("12:30") },
    { mealType: "점심", name: "현미밥 (반공기)", caloriesKcal: 160, createdAt: makeIsoAt("12:30") },
    { mealType: "간식", name: "아몬드 (20g)", caloriesKcal: 120, createdAt: makeIsoAt("15:00") },
    { mealType: "간식", name: "바나나 1개", caloriesKcal: 105, createdAt: makeIsoAt("15:00") },
    // 기존 섭취 칼로리(1,460)를 맞추기 위한 추가 항목(대시보드에 없던 더미)
    { mealType: "점심", name: "올리브오일 드레싱", caloriesKcal: 235, createdAt: makeIsoAt("12:31") },
  ].map((e, idx) => ({
    id: `seed-${idx + 1}`,
    ...e,
  }))

  return {
    goalCaloriesKcal: 2000,
    entries,
  }
}

const DietContext = React.createContext<DietContextValue | null>(null)

export function DietProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useLocalStorageState<DietState>(STORAGE_KEY, {
    defaultValue: seedState(),
  })

  const totalConsumedCalories = React.useMemo(
    () => state.entries.reduce((sum, e) => sum + (e.caloriesKcal || 0), 0),
    [state.entries],
  )

  const remainingCalories = React.useMemo(
    () => Math.max(state.goalCaloriesKcal - totalConsumedCalories, 0),
    [state.goalCaloriesKcal, totalConsumedCalories],
  )

  const addEntry = React.useCallback(
    ({ mealType, name, caloriesKcal }: { mealType: MealType; name: string; caloriesKcal: number }) => {
      const safeCalories = Math.max(0, Math.round(Number(caloriesKcal) || 0))
      const newEntry: DietEntry = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        mealType,
        name: name.trim() || "식단",
        caloriesKcal: safeCalories,
        createdAt: new Date().toISOString(),
      }
      setState((prev) => ({ ...prev, entries: [newEntry, ...prev.entries] }))
    },
    [setState],
  )

  const clearEntries = React.useCallback(() => {
    setState((prev) => ({ ...prev, entries: [] }))
  }, [setState])

  const value = React.useMemo<DietContextValue>(
    () => ({
      ...state,
      addEntry,
      clearEntries,
      totalConsumedCalories,
      remainingCalories,
    }),
    [state, addEntry, clearEntries, totalConsumedCalories, remainingCalories],
  )

  return <DietContext.Provider value={value}>{children}</DietContext.Provider>
}

export function useDiet() {
  const ctx = React.useContext(DietContext)
  if (!ctx) throw new Error("useDiet must be used within DietProvider")
  return ctx
}

