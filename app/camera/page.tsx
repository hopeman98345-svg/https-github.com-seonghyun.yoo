 "use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { UploadCloud, Sparkles, Utensils } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { useDiet } from "@/lib/diet-store"

type AnalysisStatus = "idle" | "analyzing" | "done"

type NutritionResult = {
  foodName: string
  caloriesKcal: number
  macros: {
    proteinG: number
    carbsG: number
    fatG: number
  }
  confidence: number
}

export default function CameraPage() {
  const { addEntry } = useDiet()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [status, setStatus] = useState<AnalysisStatus>("idle")
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [result, setResult] = useState<NutritionResult | null>(null)

  const fakeResult = useMemo<NutritionResult>(
    () => ({
      foodName: "아보카도 샌드위치",
      caloriesKcal: 450,
      macros: { proteinG: 18, carbsG: 52, fatG: 19 },
      confidence: 0.86,
    }),
    [],
  )

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  useEffect(() => {
    if (status !== "analyzing") return

    const timer = window.setTimeout(() => {
      setResult(fakeResult)
      setStatus("done")
    }, 3000)

    return () => window.clearTimeout(timer)
  }, [status, fakeResult])

  const openFilePicker = () => inputRef.current?.click()

  const onPickFile = (file: File | null) => {
    if (!file) return

    setSelectedFileName(file.name)
    setResult(null)
    setStatus("analyzing")

    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return URL.createObjectURL(file)
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">카메라</h2>
          <p className="text-sm text-muted-foreground">
            식사 사진을 올리면 AI가 영양 성분을 분석해드려요.
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => onPickFile(e.target.files?.[0] ?? null)}
        />

        {/* Upload area */}
        <button
          type="button"
          onClick={openFilePicker}
          className="group relative w-full rounded-2xl border border-border/70 bg-card shadow-sm hover:shadow-md transition-shadow overflow-hidden"
          aria-label="사진 업로드"
        >
          <div className="p-10 sm:p-14 flex flex-col items-center justify-center gap-4">
            <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <UploadCloud className="size-7" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-lg font-semibold text-foreground">사진 업로드</p>
              <p className="text-sm text-muted-foreground">
                클릭해서 사진을 선택하세요 (JPG/PNG 등)
              </p>
              {selectedFileName && (
                <p className="text-xs text-muted-foreground mt-2">
                  선택됨: <span className="text-foreground font-medium">{selectedFileName}</span>
                </p>
              )}
            </div>
          </div>

          {previewUrl && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
              <img
                src={previewUrl}
                alt="업로드한 사진 미리보기"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <div className="text-left min-w-0">
                  <p className="text-sm font-semibold text-white truncate">사진 변경</p>
                  <p className="text-xs text-white/80 truncate">
                    다른 사진을 선택하려면 클릭하세요
                  </p>
                </div>
                <div className="shrink-0 rounded-xl bg-white/15 px-3 py-2 text-xs text-white">
                  다시 업로드
                </div>
              </div>
            </div>
          )}
        </button>

        {/* Analyzing */}
        {status === "analyzing" && (
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                분석 중
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Spinner className="size-5 text-primary" />
              <p className="text-sm text-muted-foreground">
                AI가 영양 성분을 분석 중입니다...
              </p>
            </CardContent>
          </Card>
        )}

        {/* Result */}
        {status === "done" && result && (
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Utensils className="h-5 w-5 text-primary" />
                분석 결과
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl bg-secondary/20 border border-border/60 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-foreground">
                      {result.foodName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {result.caloriesKcal}kcal · 신뢰도 {Math.round(result.confidence * 100)}%
                    </p>
                  </div>
                  <div className="shrink-0 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
                    가상 결과
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-background border border-border/60 p-3 text-center">
                    <p className="text-xs text-muted-foreground">탄수화물</p>
                    <p className="text-lg font-semibold text-foreground">{result.macros.carbsG}g</p>
                  </div>
                  <div className="rounded-xl bg-background border border-border/60 p-3 text-center">
                    <p className="text-xs text-muted-foreground">단백질</p>
                    <p className="text-lg font-semibold text-foreground">{result.macros.proteinG}g</p>
                  </div>
                  <div className="rounded-xl bg-background border border-border/60 p-3 text-center">
                    <p className="text-xs text-muted-foreground">지방</p>
                    <p className="text-lg font-semibold text-foreground">{result.macros.fatG}g</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                <Button variant="outline" onClick={openFilePicker}>
                  다른 사진 선택
                </Button>
                <Button
                  onClick={() => {
                    addEntry({
                      mealType: "간식",
                      name: result.foodName,
                      caloriesKcal: result.caloriesKcal,
                    })
                  }}
                >
                  식단에 기록하기
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}

