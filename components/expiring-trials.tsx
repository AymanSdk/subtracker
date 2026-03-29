"use client"

import { AlertTriangle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { subscriptions, getExpiringTrials, formatCurrency, getDaysUntil } from "@/lib/data"

export function ExpiringTrials() {
  const expiring = getExpiringTrials(subscriptions, 14)

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">
            Expiring Trials
          </h3>
          <p className="text-sm text-muted-foreground">Action needed soon</p>
        </div>
        <Link
          href="/trials"
          className="flex items-center gap-1 text-sm text-primary hover:underline"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="space-y-3">
        {expiring.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No trials expiring soon
          </p>
        ) : (
          expiring.map((sub) => {
            const daysUntil = getDaysUntil(sub.trialEndDate!)
            const isUrgent = daysUntil <= 3
            return (
              <div
                key={sub.id}
                className={`flex items-center justify-between rounded-lg p-3 ${
                  isUrgent ? "bg-destructive/10" : "bg-secondary/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-semibold ${
                      isUrgent
                        ? "bg-destructive/20 text-destructive"
                        : "bg-secondary text-primary"
                    }`}
                  >
                    {sub.logo}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">
                      {sub.name}
                    </p>
                    <div className="flex items-center gap-1">
                      {isUrgent && (
                        <AlertTriangle className="h-3 w-3 text-destructive" />
                      )}
                      <p
                        className={`text-xs ${
                          isUrgent ? "text-destructive" : "text-muted-foreground"
                        }`}
                      >
                        {daysUntil === 0
                          ? "Expires today!"
                          : daysUntil === 1
                          ? "Expires tomorrow"
                          : `${daysUntil} days left`}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-card-foreground">
                    {formatCurrency(sub.price)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {sub.autoRenew ? "Will renew" : "Won't renew"}
                  </p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
