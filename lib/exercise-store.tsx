"use client"

import * as React from "react"

export type ExerciseType = "달리기" | "자전거" | "웨이트" | "요가"

export type WeightPart = "하체" | "등" | "어깨" | "가슴" | "팔"

export type ExerciseLog = {
  id: string
  type: ExerciseType
  minutes: number
  caloriesBurned: number
  weightPart?: WeightPart
  createdAt: string
}

type ExerciseState = {
  logs: ExerciseLog[]
}

type ExerciseContextValue = ExerciseState & {
  addLog: (input: {
    type: ExerciseType
    minutes: number
    weightPart?: WeightPart
  }) => void
  clearLogs: () => void
  totalBurnedCalories: number
}

const STORAGE_KEY = "nutritrack.exercise.logs.v1"

function clampInt(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.max(min, Math.min(max, Math.trunc(value)))
}

function estimateCalories(type: ExerciseType, minutes: number) {
  // 간단한 데모용 추정치 (kcal/min)
  const kcalPerMin: Record<ExerciseType, number> = {
    달리기: 10,
    자전거: 8,
    웨이트: 6,
    요가: 3.5,
  }
  return Math.round(kcalPerMin[type] * minutes)
}

function safeParseLogs(raw: string | null): ExerciseLog[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(Boolean) as ExerciseLog[]
  } catch {
    return []
  }
}

const ExerciseContext = React.createContext<ExerciseContextValue | null>(null)

export function ExerciseProvider({ children }: { children: React.ReactNode }) {
  const [logs, setLogs] = React.useState<ExerciseLog[]>([])

  React.useEffect(() => {
    setLogs(safeParseLogs(window.localStorage.getItem(STORAGE_KEY)))
  }, [])

  React.useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(logs))
  }, [logs])

  const totalBurnedCalories = React.useMemo(
    () => logs.reduce((sum, l) => sum + (l.caloriesBurned || 0), 0),
    [logs],
  )

  const addLog = React.useCallback(
    ({
      type,
      minutes,
      weightPart,
    }: {
      type: ExerciseType
      minutes: number
      weightPart?: WeightPart
    }) => {
      const safeMinutes = clampInt(minutes, 1, 999)
      const caloriesBurned = estimateCalories(type, safeMinutes)

      const newLog: ExerciseLog = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        type,
        minutes: safeMinutes,
        caloriesBurned,
        weightPart: type === "웨이트" ? weightPart : undefined,
        createdAt: new Date().toISOString(),
      }

      setLogs((prev) => [newLog, ...prev])
    },
    [],
  )

  const clearLogs = React.useCallback(() => setLogs([]), [])

  const value = React.useMemo<ExerciseContextValue>(
    () => ({ logs, addLog, clearLogs, totalBurnedCalories }),
    [logs, addLog, clearLogs, totalBurnedCalories],
  )

  return <ExerciseContext.Provider value={value}>{children}</ExerciseContext.Provider>
}

export function useExercise() {
  const ctx = React.useContext(ExerciseContext)
  if (!ctx) {
    throw new Error("useExercise must be used within ExerciseProvider")
  }
  return ctx
}

