 "use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Leaf } from "lucide-react"
import { cn } from "@/lib/utils"

type CommunityPost = {
  id: string
  userName: string
  mealTitle: string
  caloriesKcal: number
  imageAlt: string
}

export default function CommunityPage() {
  const posts: CommunityPost[] = [
    {
      id: "p1",
      userName: "민지",
      mealTitle: "아보카도 샌드위치 + 샐러드",
      caloriesKcal: 450,
      imageAlt: "아보카도 샌드위치 사진",
    },
    {
      id: "p2",
      userName: "서준",
      mealTitle: "닭가슴살 도시락",
      caloriesKcal: 520,
      imageAlt: "닭가슴살 도시락 사진",
    },
    {
      id: "p3",
      userName: "지우",
      mealTitle: "그릭요거트 볼 + 과일",
      caloriesKcal: 310,
      imageAlt: "그릭요거트 볼 사진",
    },
    {
      id: "p4",
      userName: "현우",
      mealTitle: "연어 포케",
      caloriesKcal: 610,
      imageAlt: "연어 포케 사진",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">커뮤니티</h2>
          <p className="text-sm text-muted-foreground">
            오늘의 식단을 공유하고 서로 응원해요.
          </p>
        </div>

        <div className="space-y-5">
          {posts.map((post) => (
            <Card key={post.id} className="border-0 shadow-sm overflow-hidden">
              {/* Post header */}
              <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar className="size-10 ring-2 ring-primary/15">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {post.userName.slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {post.userName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {post.mealTitle}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-2.5 py-1 text-xs font-medium">
                  <Leaf className="size-3.5" />
                  건강 식단
                </div>
              </div>

              {/* Photo */}
              <div
                className={cn(
                  "relative w-full",
                  "aspect-[4/5] sm:aspect-[16/10]",
                  "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-secondary/10 to-background",
                )}
                aria-label={post.imageAlt}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-2xl border border-border/60 bg-background/70 backdrop-blur px-4 py-2 text-sm text-muted-foreground">
                    데모 식단 사진
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent" />
                <div className="absolute left-4 bottom-3 right-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-white text-sm font-semibold truncate">
                      {post.mealTitle}
                    </p>
                    <p className="text-white/85 text-xs">
                      총 {post.caloriesKcal}kcal
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="rounded-xl"
                      aria-label="좋아요"
                    >
                      <Heart className="size-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="rounded-xl"
                      aria-label="댓글"
                    >
                      <MessageCircle className="size-5" />
                    </Button>
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">총 칼로리 </span>
                    <span className="text-foreground font-semibold">
                      {post.caloriesKcal}
                    </span>
                    <span className="text-muted-foreground">kcal</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}

