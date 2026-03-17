"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Coffee, Sun, Cookie, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDiet, type MealType } from "@/lib/diet-store"

interface Meal {
  type: string
  icon: React.ReactNode
  time: string
  items: { name: string; calories: number }[]
  iconBg: string
  iconColor: string
}

export function MealsTimeline() {
  const { entries } = useDiet()

  const mealMeta: Record<MealType, Omit<Meal, "items" | "time" | "type"> & { label: string }> = {
    아침: { label: "아침 식사", icon: <Coffee className="h-5 w-5" />, iconBg: "bg-chart-4/10", iconColor: "text-chart-4" },
    점심: { label: "점심 식사", icon: <Sun className="h-5 w-5" />, iconBg: "bg-primary/10", iconColor: "text-primary" },
    저녁: { label: "저녁 식사", icon: <Sun className="h-5 w-5" />, iconBg: "bg-chart-2/10", iconColor: "text-chart-2" },
    간식: { label: "간식", icon: <Cookie className="h-5 w-5" />, iconBg: "bg-accent/10", iconColor: "text-accent" },
  }

  const grouped = entries
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1))
    .reduce<Record<string, { mealType: MealType; time: string; items: { name: string; calories: number }[] }>>(
      (acc, e) => {
        const time = new Date(e.createdAt).toLocaleTimeString("ko-KR", {
          hour: "2-digit",
          minute: "2-digit",
        })
        const key = `${e.mealType}-${time}`
        if (!acc[key]) acc[key] = { mealType: e.mealType, time, items: [] }
        acc[key].items.push({ name: e.name, calories: e.caloriesKcal })
        return acc
      },
      {},
    )

  const meals: Meal[] = Object.values(grouped).map((g) => ({
    type: mealMeta[g.mealType].label,
    icon: mealMeta[g.mealType].icon,
    iconBg: mealMeta[g.mealType].iconBg,
    iconColor: mealMeta[g.mealType].iconColor,
    time: g.time,
    items: g.items,
  }))

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-foreground">오늘의 식사</CardTitle>
        <Button variant="outline" size="sm" className="h-8 gap-1.5" disabled>
          <Plus className="h-4 w-4" />
          추가
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {meals.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              아직 기록된 식단이 없어요. 카메라에서 분석 후 “식단에 기록하기”를 눌러보세요.
            </p>
          ) : (
            meals.map((meal, index) => (
            <div key={index} className="relative">
              {/* Timeline connector */}
              {index < meals.length - 1 && (
                <div className="absolute left-5 top-14 w-0.5 h-8 bg-border" />
              )}
              
              <div className="flex gap-4 p-3 rounded-xl hover:bg-secondary/30 transition-colors">
                <div className={`p-2.5 rounded-xl ${meal.iconBg} shrink-0`}>
                  <div className={meal.iconColor}>{meal.icon}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{meal.type}</h4>
                    <span className="text-xs text-muted-foreground">{meal.time}</span>
                  </div>
                  <div className="space-y-1">
                    {meal.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground truncate">{item.name}</span>
                        <span className="text-foreground font-medium shrink-0 ml-2">{item.calories} kcal</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
