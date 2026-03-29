"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSubscriptions } from "@/lib/subscription-store"
import { formatCurrency, getCategoryLabel } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function CalendarPage() {
  const { subscriptions } = useSubscriptions()
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const monthName = currentDate.toLocaleString("default", { month: "long" })

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfMonth = new Date(year, month, 1).getDay()

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const paymentsByDate = useMemo(() => {
    const payments: Record<number, typeof subscriptions> = {}

    subscriptions.forEach((sub) => {
      const billingDate = new Date(sub.nextBillingDate)
      if (billingDate.getFullYear() === year && billingDate.getMonth() === month) {
        const day = billingDate.getDate()
        if (!payments[day]) payments[day] = []
        payments[day].push(sub)
      }
    })

    return payments
  }, [subscriptions, year, month])

  const trialsByDate = useMemo(() => {
    const trials: Record<number, typeof subscriptions> = {}

    subscriptions
      .filter((sub) => sub.isTrial && sub.trialEndDate)
      .forEach((sub) => {
        const trialDate = new Date(sub.trialEndDate!)
        if (trialDate.getFullYear() === year && trialDate.getMonth() === month) {
          const day = trialDate.getDate()
          if (!trials[day]) trials[day] = []
          trials[day].push(sub)
        }
      })

    return trials
  }, [subscriptions, year, month])

  const today = new Date()
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month
  const todayDate = today.getDate()

  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const selectedPayments = selectedDay ? paymentsByDate[selectedDay] || [] : []
  const selectedTrials = selectedDay ? trialsByDate[selectedDay] || [] : []

  return (
    <AppShell>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Calendar</h1>
            <p className="mt-1 text-muted-foreground">
              View your upcoming payments and trial expirations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={goToToday}>
              Today
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-6 text-xl font-semibold text-card-foreground">
                {monthName} {year}
              </h2>

              <div className="grid grid-cols-7 gap-1">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div
                    key={day}
                    className="py-2 text-center text-sm font-medium text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}

                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square p-1" />
                ))}

                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1
                  const hasPayments = paymentsByDate[day]?.length > 0
                  const hasTrials = trialsByDate[day]?.length > 0
                  const isToday = isCurrentMonth && day === todayDate
                  const isSelected = selectedDay === day

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                      className={cn(
                        "relative aspect-square rounded-lg p-1 text-sm transition-colors",
                        isToday && "ring-2 ring-primary",
                        isSelected && "bg-primary text-primary-foreground",
                        !isSelected && "hover:bg-secondary",
                        !isSelected && hasPayments && "bg-primary/10",
                        !isSelected && hasTrials && !hasPayments && "bg-warning/10"
                      )}
                    >
                      <span
                        className={cn(
                          "font-medium",
                          isSelected
                            ? "text-primary-foreground"
                            : "text-card-foreground"
                        )}
                      >
                        {day}
                      </span>
                      {(hasPayments || hasTrials) && !isSelected && (
                        <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 gap-1">
                          {hasPayments && (
                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          )}
                          {hasTrials && (
                            <div className="h-1.5 w-1.5 rounded-full bg-warning" />
                          )}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 flex gap-6">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Payment Due</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-warning" />
                  <span className="text-sm text-muted-foreground">Trial Expires</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                {selectedDay
                  ? `${monthName} ${selectedDay}, ${year}`
                  : "Select a Date"}
              </h3>

              {!selectedDay ? (
                <p className="text-sm text-muted-foreground">
                  Click on a date to view scheduled payments and trial
                  expirations
                </p>
              ) : selectedPayments.length === 0 && selectedTrials.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No payments or trials scheduled for this date
                </p>
              ) : (
                <div className="space-y-4">
                  {selectedPayments.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-lg bg-secondary/50 p-4"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-sm font-semibold text-primary">
                            {sub.logo}
                          </div>
                          <div>
                            <p className="font-medium text-card-foreground">
                              {sub.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {getCategoryLabel(sub.category)}
                            </p>
                          </div>
                        </div>
                        <Badge className="bg-primary/20 text-primary">
                          Payment
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Amount
                        </span>
                        <span className="font-semibold text-card-foreground">
                          {formatCurrency(sub.price)}
                        </span>
                      </div>
                    </div>
                  ))}

                  {selectedTrials.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-lg bg-warning/10 p-4"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/20 text-sm font-semibold text-warning">
                            {sub.logo}
                          </div>
                          <div>
                            <p className="font-medium text-card-foreground">
                              {sub.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {getCategoryLabel(sub.category)}
                            </p>
                          </div>
                        </div>
                        <Badge className="bg-warning/20 text-warning">
                          Trial Ends
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Will charge
                        </span>
                        <span className="font-semibold text-card-foreground">
                          {formatCurrency(sub.price)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                This Month
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total Payments
                  </span>
                  <span className="font-semibold text-card-foreground">
                    {Object.values(paymentsByDate).flat().length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total Amount
                  </span>
                  <span className="font-semibold text-primary">
                    {formatCurrency(
                      Object.values(paymentsByDate)
                        .flat()
                        .reduce((sum, sub) => sum + sub.price, 0)
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Trials Expiring
                  </span>
                  <span className="font-semibold text-warning">
                    {Object.values(trialsByDate).flat().length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
