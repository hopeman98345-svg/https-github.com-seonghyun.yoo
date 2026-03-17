import { Header } from "@/components/dashboard/header"
import { DatePicker } from "@/components/dashboard/date-picker"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { CalorieProgress } from "@/components/dashboard/calorie-progress"
import { PriceInsights } from "@/components/dashboard/price-insights"
import { MealsTimeline } from "@/components/dashboard/meals-timeline"
import { WaterIntake } from "@/components/dashboard/water-intake"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Date Picker */}
        <DatePicker />
        
        {/* Summary Cards */}
        <SummaryCards />
        
        {/* Middle Section - Progress & Price Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CalorieProgress />
          <PriceInsights />
        </div>
        
        {/* Bottom Section - Meals & Water */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MealsTimeline />
          <WaterIntake />
        </div>
      </main>
    </div>
  )
}
