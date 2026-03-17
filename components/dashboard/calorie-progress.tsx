"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MacroProgressProps {
  label: string
  current: number
  target: number
  color: string
}

function MacroProgress({ label, current, target, color }: MacroProgressProps) {
  const percentage = Math.round((current / target) * 100)
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm text-muted-foreground">
          {current}g / {target}g
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  )
}

export function CalorieProgress() {
  const goalPercentage = 73
  const circumference = 2 * Math.PI * 70
  const strokeDashoffset = circumference - (goalPercentage / 100) * circumference

  const macros = [
    { label: "단백질", current: 89, target: 150, color: "bg-primary" },
    { label: "탄수화물", current: 156, target: 250, color: "bg-chart-2" },
    { label: "지방", current: 45, target: 65, color: "bg-accent" }
  ]

  return (
    <Card className="border-0 shadow-sm h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground">오늘의 진행률</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Circular Progress */}
        <div className="flex justify-center">
          <div className="relative w-44 h-44">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-muted"
              />
              {/* Progress circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                className="text-primary transition-all duration-1000"
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: strokeDashoffset
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-foreground">{goalPercentage}%</span>
              <span className="text-sm text-muted-foreground">목표 달성</span>
            </div>
          </div>
        </div>

        {/* Macro Progress Bars */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-foreground">영양소 섭취량</h4>
          {macros.map((macro) => (
            <MacroProgress key={macro.label} {...macro} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
