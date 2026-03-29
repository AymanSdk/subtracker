"use client"

import { AlertTriangle, Bell, Calendar, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Subscription } from "@/lib/types"
import { formatCurrency, formatDate, getDaysUntil, getCategoryLabel } from "@/lib/data"
import { cn } from "@/lib/utils"

interface TrialCardProps {
  subscription: Subscription
  onCancel: (id: string) => void
  onSetReminder?: (id: string) => void
}

export function TrialCard({ subscription, onCancel, onSetReminder }: TrialCardProps) {
  const daysLeft = getDaysUntil(subscription.trialEndDate!)
  const isUrgent = daysLeft <= 3
  const isExpired = daysLeft < 0

  const progressPercentage = Math.max(0, Math.min(100, ((14 - daysLeft) / 14) * 100))

  return (
    <div
      className={cn(
        "group rounded-xl border bg-card p-6 transition-all",
        isUrgent && !isExpired
          ? "border-warning/50 bg-warning/5"
          : isExpired
          ? "border-destructive/50 bg-destructive/5"
          : "border-border hover:border-primary/50"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl text-lg font-semibold",
              isUrgent && !isExpired
                ? "bg-warning/20 text-warning"
                : isExpired
                ? "bg-destructive/20 text-destructive"
                : "bg-secondary text-primary"
            )}
          >
            {subscription.logo}
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">
              {subscription.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {getCategoryLabel(subscription.category)}
            </p>
          </div>
        </div>
        <Badge
          className={cn(
            isUrgent && !isExpired
              ? "bg-warning/20 text-warning hover:bg-warning/30"
              : isExpired
              ? "bg-destructive/20 text-destructive hover:bg-destructive/30"
              : "bg-primary/20 text-primary hover:bg-primary/30"
          )}
        >
          {isExpired
            ? "Expired"
            : daysLeft === 0
            ? "Ends Today"
            : daysLeft === 1
            ? "1 Day Left"
            : `${daysLeft} Days Left`}
        </Badge>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Trial Progress</span>
          <span className="font-medium text-card-foreground">
            {isExpired ? "Completed" : `${Math.round(progressPercentage)}%`}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isUrgent && !isExpired
                ? "bg-warning"
                : isExpired
                ? "bg-destructive"
                : "bg-primary"
            )}
            style={{ width: `${isExpired ? 100 : progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-secondary/50 p-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-xs">Trial Ends</span>
          </div>
          <p className="mt-1 font-medium text-card-foreground">
            {formatDate(subscription.trialEndDate!)}
          </p>
        </div>
        <div className="rounded-lg bg-secondary/50 p-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-xs">After Trial</span>
          </div>
          <p className="mt-1 font-medium text-card-foreground">
            {formatCurrency(subscription.price)}/{subscription.billingCycle}
          </p>
        </div>
      </div>

      {subscription.autoRenew && !isExpired && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-warning/10 p-3 text-sm">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <span className="text-warning">
            Auto-renews after trial ends
          </span>
        </div>
      )}

      <div className="mt-6 flex gap-3">
        {onSetReminder && !isExpired && (
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onSetReminder(subscription.id)}
          >
            <Bell className="mr-2 h-4 w-4" />
            Set Reminder
          </Button>
        )}
        <Button
          variant={isUrgent || isExpired ? "destructive" : "outline"}
          className={cn("flex-1", !isUrgent && !isExpired && "hover:bg-destructive/10 hover:text-destructive hover:border-destructive")}
          onClick={() => onCancel(subscription.id)}
        >
          <X className="mr-2 h-4 w-4" />
          {isExpired ? "Remove" : "Cancel Trial"}
        </Button>
      </div>
    </div>
  )
}
