"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { subscriptions, getUpcomingPayments, formatCurrency, getDaysUntil } from "@/lib/data"

export function UpcomingPayments() {
  const upcoming = getUpcomingPayments(subscriptions, 14)

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">
            Upcoming Payments
          </h3>
          <p className="text-sm text-muted-foreground">Next 14 days</p>
        </div>
        <Link
          href="/subscriptions"
          className="flex items-center gap-1 text-sm text-primary hover:underline"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="space-y-3">
        {upcoming.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No upcoming payments
          </p>
        ) : (
          upcoming.slice(0, 5).map((sub) => {
            const daysUntil = getDaysUntil(sub.nextBillingDate)
            return (
              <div
                key={sub.id}
                className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-sm font-semibold text-primary">
                    {sub.logo}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">
                      {sub.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {daysUntil === 0
                        ? "Due today"
                        : daysUntil === 1
                        ? "Due tomorrow"
                        : `Due in ${daysUntil} days`}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-card-foreground">
                  {formatCurrency(sub.price)}
                </p>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
