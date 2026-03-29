import { DollarSign, CreditCard, Clock, TrendingUp } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { StatCard } from "@/components/stat-card"
import { SpendingChart } from "@/components/spending-chart"
import { CategoryChart } from "@/components/category-chart"
import { UpcomingPayments } from "@/components/upcoming-payments"
import { ExpiringTrials } from "@/components/expiring-trials"
import {
  subscriptions,
  getMonthlyTotal,
  getYearlyProjection,
  formatCurrency,
} from "@/lib/data"

export default function DashboardPage() {
  const monthlyTotal = getMonthlyTotal(subscriptions)
  const yearlyProjection = getYearlyProjection(subscriptions)
  const activeSubscriptions = subscriptions.filter((s) => !s.isTrial).length
  const activeTrials = subscriptions.filter((s) => s.isTrial).length

  return (
    <AppShell>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Overview of your subscriptions and spending
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Monthly Spending"
            value={formatCurrency(monthlyTotal)}
            change="+5.2% from last month"
            changeType="negative"
            icon={DollarSign}
          />
          <StatCard
            title="Yearly Projection"
            value={formatCurrency(yearlyProjection)}
            change="Based on current subscriptions"
            changeType="neutral"
            icon={TrendingUp}
          />
          <StatCard
            title="Active Subscriptions"
            value={activeSubscriptions.toString()}
            change={`${activeTrials} free trials`}
            changeType="neutral"
            icon={CreditCard}
          />
          <StatCard
            title="Next Payment"
            value="Apr 1"
            change="AWS - $45.00"
            changeType="neutral"
            icon={Clock}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SpendingChart />
          <CategoryChart />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <UpcomingPayments />
          <ExpiringTrials />
        </div>
      </div>
    </AppShell>
  )
}
