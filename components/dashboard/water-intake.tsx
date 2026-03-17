"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets } from "lucide-react"
import { useHydration } from "@/lib/hydration-store"

export function WaterIntake() {
  const { glasses, totalGlasses, setGlasses } = useHydration()

  const toggleGlass = (index: number) => {
    if (index + 1 === glasses) {
      setGlasses(index)
    } else {
      setGlasses(index + 1)
    }
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Droplets className="h-5 w-5 text-chart-2" />
          수분 섭취
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            오늘 {glasses}잔 / {totalGlasses}잔 목표
          </span>
          <span className="text-sm font-medium text-primary">
            {glasses * 250}ml
          </span>
        </div>
        
        {/* Water glasses grid */}
        <div className="grid grid-cols-8 gap-2">
          {Array.from({ length: totalGlasses }).map((_, index) => (
            <button
              key={index}
              onClick={() => toggleGlass(index)}
              className={`
                aspect-square rounded-lg flex items-center justify-center
                transition-all duration-200 hover:scale-105 active:scale-95
                ${index < glasses 
                  ? "bg-chart-2 text-white shadow-sm" 
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }
              `}
              aria-label={`물 ${index + 1}잔 ${index < glasses ? "완료" : "미완료"}`}
            >
              <svg 
                viewBox="0 0 24 24" 
                className="w-5 h-5"
                fill="currentColor"
              >
                <path d="M17 19H7c-1.1 0-2-.9-2-2V7c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v10c0 1.1-.9 2-2 2z" 
                  opacity={index < glasses ? 1 : 0.4}
                />
                <path d="M18 3H6c-.55 0-1 .45-1 1v1h14V4c0-.55-.45-1-1-1z" />
              </svg>
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-chart-2 rounded-full transition-all duration-300"
              style={{ width: `${(glasses / totalGlasses) * 100}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-center">
            {glasses >= totalGlasses 
              ? "🎉 오늘 목표를 달성했습니다!" 
              : `${totalGlasses - glasses}잔 더 마시면 목표 달성!`
            }
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
