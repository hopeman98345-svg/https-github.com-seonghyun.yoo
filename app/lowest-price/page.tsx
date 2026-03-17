"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"
import { Wallet, TrendingDown, TrendingUp } from "lucide-react"
import { useLowestPrice } from "@/lib/lowest-price-store"

type IngredientStat = {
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

function formatWon(value: number) {
  return `₩${value.toLocaleString("ko-KR")}`
}

function TrendBadge({ trend, changePct }: { trend: IngredientStat["trend"]; changePct: number }) {
  const isUp = trend === "up"
  const isDown = trend === "down"
  const text =
    trend === "stable" ? "변동 없음" : `${isUp ? "+" : ""}${changePct.toFixed(0)}%`

  return (
    <div
      className={[
        "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
        isUp
          ? "bg-destructive/10 text-destructive"
          : isDown
            ? "bg-primary/10 text-primary"
            : "bg-secondary text-muted-foreground",
      ].join(" ")}
      aria-label={`가격 추세: ${text}`}
    >
      {isUp && <TrendingUp className="h-3 w-3" />}
      {isDown && <TrendingDown className="h-3 w-3" />}
      <span>{text}</span>
    </div>
  )
}

export default function LowestPricePage() {
  const lowestPriceData = useLowestPrice()
  const weeklyBudget = lowestPriceData.weeklyBudget
  const daily = lowestPriceData.weeklySpendByDay

  const totalSpent = daily.reduce((sum, d) => sum + d.spent, 0)
  const remaining = Math.max(weeklyBudget - totalSpent, 0)

  const ingredients = lowestPriceData.ingredients as IngredientStat[]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">최저가 찾기</h2>
            <p className="text-sm text-muted-foreground">
              식재료 가격 통계와 주간 예산 흐름을 한눈에 확인하세요.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ingredient price stats */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold text-foreground">
                식재료 가격 통계
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ingredients.map((item) => (
                  <div
                    key={`${item.name}-${item.unit}`}
                    className="rounded-xl border border-border/60 bg-secondary/20 p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {item.name} <span className="text-muted-foreground font-medium">({item.unit})</span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          최저 {formatWon(item.minPrice)} · 평균 {formatWon(item.avgPrice)} · 최고 {formatWon(item.maxPrice)}
                        </p>
                      </div>
                      <TrendBadge trend={item.trend} changePct={item.changePct} />
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, (item.avgPrice / item.maxPrice) * 100),
                          )}%`,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      평균가가 최고가 대비{" "}
                      <span className="text-foreground font-medium">
                        {Math.round((item.avgPrice / item.maxPrice) * 100)}%
                      </span>
                      입니다.
                    </p>

                    <div className="pt-1 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          추천 구매처:{" "}
                          <span className="text-foreground font-medium">{item.topStore.storeName}</span>
                        </p>
                        <p className="text-xs text-muted-foreground truncate" title={item.topStore.productName}>
                          {item.topStore.productName}
                        </p>
                      </div>
                      <Button size="sm" variant="outline" className="shrink-0" asChild>
                        <a
                          href={item.topStore.productUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.topStore.storeName} 상품 상세 페이지 열기 (새 탭)`}
                        >
                          상품 보러가기
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Budget graph */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Wallet className="h-5 w-5 text-primary" />
                예산 그래프
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl bg-secondary/20 p-4 border border-border/60">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">주간 식비 예산</span>
                  <span className="text-xl font-bold text-foreground">{formatWon(weeklyBudget)}</span>
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span className="text-muted-foreground">사용: {formatWon(totalSpent)}</span>
                  <span className="text-primary font-medium">남은 예산: {formatWon(remaining)}</span>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={daily} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="day"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                      tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--secondary))" }}
                      formatter={(value) => formatWon(Number(value))}
                      labelFormatter={(label) => `${label}요일`}
                      contentStyle={{
                        background: "hsl(var(--popover))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 12,
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Bar
                      dataKey="spent"
                      name="지출"
                      fill="hsl(var(--primary))"
                      radius={[10, 10, 4, 4]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-xs text-muted-foreground">
                막대는 요일별 식비 지출을 의미합니다. (데모 데이터)
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

