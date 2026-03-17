"use client"

import { Target, Utensils, TrendingDown, Flame } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useExercise } from "@/lib/exercise-store"
import { useDiet } from "@/lib/diet-store"

interface SummaryCardProps {
  title: string
  value: string
  unit: string
  icon: React.ReactNode
  iconBgColor: string
  iconColor: string
}

function SummaryCard({ title, value, unit, icon, iconBgColor, iconColor }: SummaryCardProps) {
  return (
    <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-xl ${iconBgColor}`}>
            <div className={iconColor}>{icon}</div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl font-semibold text-foreground">
              {value}
              <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function SummaryCards() {
  const { totalBurnedCalories } = useExercise()
  const { goalCaloriesKcal, totalConsumedCalories, remainingCalories } = useDiet()
  const baselineBurnedCalories = 320
  const burnedCalories = baselineBurnedCalories + totalBurnedCalories

  const cards = [
    {
      title: "목표 칼로리",
      value: goalCaloriesKcal.toLocaleString("ko-KR"),
      unit: "kcal",
      icon: <Target className="h-5 w-5" />,
      iconBgColor: "bg-primary/10",
      iconColor: "text-primary"
    },
    {
      title: "섭취 칼로리",
      value: totalConsumedCalories.toLocaleString("ko-KR"),
      unit: "kcal",
      icon: <Utensils className="h-5 w-5" />,
      iconBgColor: "bg-chart-2/10",
      iconColor: "text-chart-2"
    },
    {
      title: "남은 칼로리",
      value: remainingCalories.toLocaleString("ko-KR"),
      unit: "kcal",
      icon: <TrendingDown className="h-5 w-5" />,
      iconBgColor: "bg-chart-4/10",
      iconColor: "text-chart-4"
    },
    {
      title: "소모 칼로리",
      value: burnedCalories.toLocaleString("ko-KR"),
      unit: "kcal",
      icon: <Flame className="h-5 w-5" />,
      iconBgColor: "bg-accent/10",
      iconColor: "text-accent"
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <SummaryCard key={index} {...card} />
      ))}
    </div>
  )
}
