"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, TrendingDown } from "lucide-react"
import { useBudget } from "@/lib/budget-store"

interface IngredientPrice {
  name: string
  price: string
  trend: "up" | "down" | "stable"
  change: string
}

export function PriceInsights() {
  const { weeklyBudget, usedBudget, remainingBudget, budgetPercentage, ingredients } = useBudget()

  const weeklyBudgetText = `₩${weeklyBudget.toLocaleString("ko-KR")}`
  const usedBudgetText = `₩${usedBudget.toLocaleString("ko-KR")}`
  const remainingBudgetText = `₩${remainingBudget.toLocaleString("ko-KR")}`

  const ingredientRows: IngredientPrice[] = ingredients.map((i) => ({
    name: i.name,
    price: `₩${i.price.toLocaleString("ko-KR")}`,
    trend: i.trend,
    change:
      i.trend === "stable" ? "0%" : `${i.changePct > 0 ? "+" : ""}${i.changePct}%`,
  }))

  return (
    <Card className="border-0 shadow-sm h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Wallet className="h-5 w-5 text-primary" />
          가격 인사이트
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Weekly Budget Overview */}
        <div className="bg-secondary/50 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">주간 식비 예산</span>
            <span className="text-xl font-bold text-foreground">{weeklyBudgetText}</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${budgetPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">사용: {usedBudgetText}</span>
            <span className="text-primary font-medium">남은 예산: {remainingBudgetText}</span>
          </div>
        </div>

        {/* Ingredient Prices */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">최근 재료 가격</h4>
          <div className="space-y-2">
            {ingredientRows.map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <span className="text-sm text-foreground">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{item.price}</span>
                  <div className={`flex items-center text-xs ${
                    item.trend === "up" ? "text-destructive" : 
                    item.trend === "down" ? "text-primary" : "text-muted-foreground"
                  }`}>
                    {item.trend === "up" && <TrendingUp className="h-3 w-3" />}
                    {item.trend === "down" && <TrendingDown className="h-3 w-3" />}
                    <span className="ml-1">{item.change}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
