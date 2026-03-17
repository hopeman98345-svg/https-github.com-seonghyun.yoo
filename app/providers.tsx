"use client"

import { ExerciseProvider } from "@/lib/exercise-store"
import { DietProvider } from "@/lib/diet-store"
import { HydrationProvider } from "@/lib/hydration-store"
import { BudgetProvider } from "@/lib/budget-store"
import { LowestPriceProvider } from "@/lib/lowest-price-store"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ExerciseProvider>
      <DietProvider>
        <HydrationProvider>
          <BudgetProvider>
            <LowestPriceProvider>{children}</LowestPriceProvider>
          </BudgetProvider>
        </HydrationProvider>
      </DietProvider>
    </ExerciseProvider>
  )
}

