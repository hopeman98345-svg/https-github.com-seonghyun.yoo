"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DatePicker() {
  const [currentDate, setCurrentDate] = useState(new Date())

  const formatDate = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const weekdays = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"]
    const weekday = weekdays[date.getDay()]
    return `${year}년 ${month}월 ${day}일 ${weekday}`
  }

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (direction === "prev") {
      newDate.setDate(newDate.getDate() - 1)
    } else {
      newDate.setDate(newDate.getDate() + 1)
    }
    setCurrentDate(newDate)
  }

  const isToday = () => {
    const today = new Date()
    return currentDate.toDateString() === today.toDateString()
  }

  return (
    <div className="flex items-center justify-between bg-card rounded-xl p-3 shadow-sm border-0">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Calendar className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">{formatDate(currentDate)}</h2>
          {isToday() && (
            <span className="text-xs text-primary font-medium">오늘</span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigateDate("prev")}
          className="h-9 w-9 rounded-lg hover:bg-secondary"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">이전 날짜</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigateDate("next")}
          className="h-9 w-9 rounded-lg hover:bg-secondary"
          disabled={isToday()}
        >
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">다음 날짜</span>
        </Button>
      </div>
    </div>
  )
}
