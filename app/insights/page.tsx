"use client"

import { useMemo } from "react"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Lightbulb,
  PiggyBank,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { AppShell } from "@/components/app-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useSubscriptions } from "@/lib/subscription-store"
import {
  formatCurrency,
  getMonthlyTotal,
  getYearlyProjection,
  getCategoryLabel,
  spendingHistory,
} from "@/lib/data"
import { Category } from "@/lib/types"

interface Insight {
  id: string
  type: "saving" | "warning" | "info"
  title: string
  description: string
  action?: string
  savings?: number
}

export default function InsightsPage() {
  const { subscriptions } = useSubscriptions()

  const monthlyTotal = getMonthlyTotal(subscriptions)
  const yearlyProjection = getYearlyProjection(subscriptions)
  const lastMonthTotal = spendingHistory[spendingHistory.length - 2]?.amount || 0
  const monthlyChange = ((monthlyTotal - lastMonthTotal) / lastMonthTotal) * 100

  const categoryBreakdown = useMemo(() => {
    const breakdown: Record<Category, { amount: number; count: number }> = {} as Record<
      Category,
      { amount: number; count: number }
    >

    subscriptions.forEach((sub) => {
      if (!breakdown[sub.category]) {
        breakdown[sub.category] = { amount: 0, count: 0 }
      }
      const monthlyAmount =
        sub.billingCycle === "yearly"
          ? sub.price / 12
          : sub.billingCycle === "weekly"
          ? sub.price * 4.33
          : sub.billingCycle === "quarterly"
          ? sub.price / 3
          : sub.price
      breakdown[sub.category].amount += monthlyAmount
      breakdown[sub.category].count += 1
    })

    return Object.entries(breakdown)
      .map(([category, data]) => ({
        category: category as Category,
        name: getCategoryLabel(category),
        amount: data.amount,
        count: data.count,
      }))
      .sort((a, b) => b.amount - a.amount)
  }, [subscriptions])

  const topSubscriptions = useMemo(() => {
    return [...subscriptions]
      .map((sub) => ({
        ...sub,
        monthlyAmount:
          sub.billingCycle === "yearly"
            ? sub.price / 12
            : sub.billingCycle === "weekly"
            ? sub.price * 4.33
            : sub.billingCycle === "quarterly"
            ? sub.price / 3
            : sub.price,
      }))
      .sort((a, b) => b.monthlyAmount - a.monthlyAmount)
      .slice(0, 5)
  }, [subscriptions])

  const insights: Insight[] = useMemo(() => {
    const result: Insight[] = []

    // Check for duplicate streaming services
    const entertainment = subscriptions.filter(
      (s) => s.category === "entertainment"
    )
    if (entertainment.length > 2) {
      const totalEntertainment = entertainment.reduce((sum, s) => {
        const monthly =
          s.billingCycle === "yearly" ? s.price / 12 : s.price
        return sum + monthly
      }, 0)
      result.push({
        id: "entertainment",
        type: "saving",
        title: "Multiple Streaming Services",
        description: `You have ${entertainment.length} entertainment subscriptions costing ${formatCurrency(totalEntertainment)}/month. Consider consolidating.`,
        action: "Review subscriptions",
        savings: totalEntertainment * 0.3,
      })
    }

    // Check for unused subscriptions (just checking older ones as proxy)
    const oldSubscriptions = subscriptions.filter((s) => {
      const createdDate = new Date(s.createdAt)
      const sixMonthsAgo = new Date()
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
      return createdDate < sixMonthsAgo && !s.isTrial
    })
    if (oldSubscriptions.length > 0) {
      result.push({
        id: "unused",
        type: "warning",
        title: "Review Long-standing Subscriptions",
        description: `You have ${oldSubscriptions.length} subscriptions older than 6 months. Review if you&apos;re still using them.`,
        action: "Audit subscriptions",
      })
    }

    // Yearly billing opportunity
    const monthlyBilled = subscriptions.filter(
      (s) => s.billingCycle === "monthly" && s.price > 10 && !s.isTrial
    )
    if (monthlyBilled.length > 3) {
      result.push({
        id: "yearly",
        type: "info",
        title: "Switch to Annual Billing",
        description: `${monthlyBilled.length} subscriptions could save you 15-20% with annual billing.`,
        action: "View opportunities",
        savings: monthlyBilled.reduce((sum, s) => sum + s.price * 0.15 * 12, 0),
      })
    }

    // High spending alert
    if (monthlyTotal > 200) {
      result.push({
        id: "spending",
        type: "warning",
        title: "High Monthly Spending",
        description: `Your subscription spending is ${formatCurrency(monthlyTotal)}/month. This is higher than the average of $150/month.`,
        action: "Reduce spending",
      })
    }

    return result
  }, [subscriptions, monthlyTotal])

  const COLORS = [
    "oklch(0.72 0.17 162)",
    "oklch(0.7 0.15 250)",
    "oklch(0.75 0.15 50)",
    "oklch(0.65 0.18 300)",
    "oklch(0.7 0.12 200)",
  ]

  return (
    <AppShell>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Insights</h1>
          <p className="mt-1 text-muted-foreground">
            Analytics and recommendations to optimize your subscriptions
          </p>
        </div>

        {/* Overview Stats */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Monthly Spending
              </p>
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-2 text-3xl font-semibold text-card-foreground">
              {formatCurrency(monthlyTotal)}
            </p>
            <div className="mt-2 flex items-center gap-1">
              {monthlyChange >= 0 ? (
                <ArrowUpRight className="h-4 w-4 text-destructive" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-primary" />
              )}
              <span
                className={`text-sm ${
                  monthlyChange >= 0 ? "text-destructive" : "text-primary"
                }`}
              >
                {Math.abs(monthlyChange).toFixed(1)}% from last month
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Yearly Projection
              </p>
              <TrendingUp className="h-5 w-5 text-chart-2" />
            </div>
            <p className="mt-2 text-3xl font-semibold text-card-foreground">
              {formatCurrency(yearlyProjection)}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Based on current subscriptions
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Potential Savings
              </p>
              <PiggyBank className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-2 text-3xl font-semibold text-primary">
              {formatCurrency(
                insights.reduce((sum, i) => sum + (i.savings || 0), 0)
              )}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {insights.filter((i) => i.savings).length} opportunities found
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Active Insights
              </p>
              <Lightbulb className="h-5 w-5 text-warning" />
            </div>
            <p className="mt-2 text-3xl font-semibold text-card-foreground">
              {insights.length}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Recommendations for you
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Spending Trend */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-semibold text-card-foreground">
              Spending Trend
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={spendingHistory}>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                    dx={-10}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.17 0.005 285)",
                      border: "1px solid oklch(0.25 0.005 285)",
                      borderRadius: "8px",
                      color: "oklch(0.95 0 0)",
                    }}
                    formatter={(value: number) => [
                      formatCurrency(value),
                      "Spending",
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="oklch(0.72 0.17 162)"
                    strokeWidth={2}
                    dot={{ fill: "oklch(0.72 0.17 162)", strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, fill: "oklch(0.72 0.17 162)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-semibold text-card-foreground">
              Spending by Category
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryBreakdown} layout="vertical">
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.17 0.005 285)",
                      border: "1px solid oklch(0.25 0.005 285)",
                      borderRadius: "8px",
                      color: "oklch(0.95 0 0)",
                    }}
                    formatter={(value: number) => [
                      formatCurrency(value),
                      "Monthly",
                    ]}
                  />
                  <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                    {categoryBreakdown.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Subscriptions */}
        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 text-lg font-semibold text-card-foreground">
            Most Expensive Subscriptions
          </h3>
          <div className="space-y-4">
            {topSubscriptions.map((sub, index) => (
              <div
                key={sub.id}
                className="flex items-center justify-between rounded-lg bg-secondary/50 p-4"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-medium text-muted-foreground">
                    {index + 1}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-sm font-semibold text-primary">
                    {sub.logo}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">
                      {sub.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {getCategoryLabel(sub.category)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-card-foreground">
                    {formatCurrency(sub.monthlyAmount)}/mo
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(sub.monthlyAmount * 12)}/yr
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights & Recommendations */}
        {insights.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-6 text-lg font-semibold text-foreground">
              Recommendations
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {insights.map((insight) => (
                <div
                  key={insight.id}
                  className={`rounded-xl border p-6 ${
                    insight.type === "saving"
                      ? "border-primary/30 bg-primary/5"
                      : insight.type === "warning"
                      ? "border-warning/30 bg-warning/5"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {insight.type === "saving" ? (
                        <PiggyBank className="h-5 w-5 text-primary" />
                      ) : insight.type === "warning" ? (
                        <AlertCircle className="h-5 w-5 text-warning" />
                      ) : (
                        <Lightbulb className="h-5 w-5 text-chart-2" />
                      )}
                      <h4 className="font-semibold text-card-foreground">
                        {insight.title}
                      </h4>
                    </div>
                    {insight.savings && (
                      <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                        Save {formatCurrency(insight.savings)}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {insight.description}
                  </p>
                  {insight.action && (
                    <Button variant="outline" size="sm" className="mt-4">
                      {insight.action}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
