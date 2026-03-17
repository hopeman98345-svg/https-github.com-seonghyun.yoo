 "use client"

import { useMemo, useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useExercise, type ExerciseType, type WeightPart } from "@/lib/exercise-store"
import { Dumbbell, Bike, PersonStanding, HeartPulse, Plus, Trash2 } from "lucide-react"

export default function ExercisePage() {
  const { logs, addLog, clearLogs } = useExercise()

  const types = useMemo<ExerciseType[]>(
    () => ["달리기", "자전거", "웨이트", "요가"],
    [],
  )

  const [type, setType] = useState<ExerciseType>("달리기")
  const [minutes, setMinutes] = useState<string>("")
  const [weightPart, setWeightPart] = useState<WeightPart>("하체")

  const iconFor = (t: ExerciseType) => {
    switch (t) {
      case "달리기":
        return <HeartPulse className="h-4 w-4" />
      case "자전거":
        return <Bike className="h-4 w-4" />
      case "웨이트":
        return <Dumbbell className="h-4 w-4" />
      case "요가":
        return <PersonStanding className="h-4 w-4" />
    }
  }

  const onSubmit = () => {
    const min = Number(minutes)
    if (!Number.isFinite(min) || min <= 0) return
    addLog({ type, minutes: min, weightPart: type === "웨이트" ? weightPart : undefined })
    setMinutes("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">운동</h2>
          <p className="text-sm text-muted-foreground">
            운동을 기록하면 소모 칼로리가 대시보드에 자동으로 반영됩니다.
          </p>
        </div>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-foreground">
              운동 기록
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">운동 종류</p>
                <Select value={type} onValueChange={(v) => setType(v as ExerciseType)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="운동을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((t) => (
                      <SelectItem key={t} value={t}>
                        <span className="inline-flex items-center gap-2">
                          <span className="text-muted-foreground">{iconFor(t)}</span>
                          <span>{t}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">시간(분)</p>
                <Input
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="예: 30"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value.replace(/[^\d]/g, ""))}
                />
              </div>

              <div className="space-y-2 flex flex-col justify-end">
                <Button onClick={onSubmit} className="w-full" disabled={!minutes}>
                  <Plus className="h-4 w-4" />
                  기록하기
                </Button>
              </div>
            </div>

            {type === "웨이트" && (
              <div className="rounded-xl border border-border/60 bg-secondary/20 px-4">
                <Accordion type="single" collapsible defaultValue="weight-part">
                  <AccordionItem value="weight-part" className="border-b-0">
                    <AccordionTrigger className="py-3 hover:no-underline">
                      <div className="flex items-center justify-between w-full gap-3">
                        <span className="text-sm font-medium text-foreground">부위</span>
                        <span className="text-sm text-muted-foreground">
                          선택됨: <span className="text-foreground font-semibold">{weightPart}</span>
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-3">
                      <div className="flex flex-wrap gap-2">
                        {(["하체", "등", "어깨", "가슴", "팔"] as WeightPart[]).map((part) => {
                          const selected = part === weightPart
                          return (
                            <Button
                              key={part}
                              type="button"
                              size="sm"
                              variant={selected ? "default" : "outline"}
                              onClick={() => setWeightPart(part)}
                              aria-pressed={selected}
                              className="rounded-full"
                            >
                              {part}
                            </Button>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-foreground">
              오늘의 기록
            </CardTitle>
            <Button variant="outline" size="sm" onClick={clearLogs} disabled={logs.length === 0}>
              <Trash2 className="h-4 w-4" />
              전체 삭제
            </Button>
          </CardHeader>
          <CardContent>
            {logs.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                아직 기록이 없어요. 위에서 운동을 추가해보세요.
              </p>
            ) : (
              <div className="space-y-2">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-secondary/20 p-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <span className="text-muted-foreground">{iconFor(log.type)}</span>
                        {log.type}
                        {log.type === "웨이트" && log.weightPart && (
                          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            {log.weightPart}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {log.minutes}분 · {new Date(log.createdAt).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-foreground">
                        {log.caloriesBurned.toLocaleString("ko-KR")}kcal
                      </p>
                      <p className="text-xs text-muted-foreground">소모</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

