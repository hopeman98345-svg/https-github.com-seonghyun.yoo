"use client"

import { useMemo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Settings, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type TopNavCategory = {
  label: "대시보드" | "카메라" | "커뮤니티" | "운동" | "최저가 찾기"
  href: "/" | "/camera" | "/community" | "/exercise" | "/lowest-price"
}

export function Header() {
  const pathname = usePathname()
  const categories = useMemo<TopNavCategory[]>(
    () => [
      { label: "대시보드", href: "/" },
      { label: "카메라", href: "/camera" },
      { label: "커뮤니티", href: "/community" },
      { label: "운동", href: "/exercise" },
      { label: "최저가 찾기", href: "/lowest-price" },
    ],
    [],
  )

  return (
    <header className="bg-card border-b border-border px-4 py-3 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5 text-primary-foreground"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">NutriTrack Pro</h1>
            <p className="text-xs text-muted-foreground">영양 & 예산 관리</p>
          </div>
        </div>

        {/* Top Navigation */}
        <nav
          aria-label="상단 카테고리"
          className="flex-1 min-w-0 flex justify-center"
        >
          <div className="flex items-center gap-1 bg-secondary/40 p-1 rounded-xl border border-border/50 overflow-x-auto max-w-full">
            {categories.map((category) => {
              const isActive = pathname === category.href
              return (
                <Link
                  key={category.href}
                  href={category.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "shrink-0 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  )}
                >
                  {category.label}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
            <span className="sr-only">알림</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg">
            <Settings className="h-5 w-5 text-muted-foreground" />
            <span className="sr-only">설정</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg bg-secondary">
            <User className="h-5 w-5 text-foreground" />
            <span className="sr-only">프로필</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
