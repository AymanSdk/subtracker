"use client"

import { useMemo } from "react"
import { Clock, AlertTriangle, DollarSign, Calendar } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { TrialCard } from "@/components/trial-card"
import { StatCard } from "@/components/stat-card"
import { useSubscriptions } from "@/lib/subscription-store"
import { formatCurrency, getDaysUntil } from "@/lib/data"

export default function TrialsPage() {
  const { subscriptions, deleteSubscription, updateSubscription } = useSubscriptions()

  const trials = useMemo(() => {
    return subscriptions
      .filter((sub) => sub.isTrial && sub.trialEndDate)
      .sort((a, b) => {
        const daysA = getDaysUntil(a.trialEndDate!)
        const daysB = getDaysUntil(b.trialEndDate!)
        return daysA - daysB
      })
  }, [subscriptions])

  const expiringTrials = trials.filter(
    (t) => getDaysUntil(t.trialEndDate!) <= 7 && getDaysUntil(t.trialEndDate!) >= 0
  )
  const urgentTrials = trials.filter(
    (t) => getDaysUntil(t.trialEndDate!) <= 3 && getDaysUntil(t.trialEndDate!) >= 0
  )
  const potentialCharges = trials
    .filter((t) => t.autoRenew && getDaysUntil(t.trialEndDate!) >= 0)
    .reduce((sum, t) => sum + t.price, 0)

  const handleCancelTrial = (id: string) => {
    const trial = trials.find((t) => t.id === id)
    if (trial && getDaysUntil(trial.trialEndDate!) < 0) {
      deleteSubscription(id)
    } else {
      updateSubscription(id, { isTrial: false, autoRenew: false })
    }
  }

  const handleSetReminder = (id: string) => {
    alert(`Reminder set for subscription ${id}`)
  }

  return (
    <AppShell>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Free Trials</h1>
          <p className="mt-1 text-muted-foreground">
            Track and manage your trial subscriptions
          </p>
        </div>

        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Active Trials"
            value={trials.filter((t) => getDaysUntil(t.trialEndDate!) >= 0).length.toString()}
            change={`${trials.length} total`}
            changeType="neutral"
            icon={Clock}
          />
          <StatCard
            title="Expiring Soon"
            value={expiringTrials.length.toString()}
            change="Within 7 days"
            changeType={expiringTrials.length > 0 ? "negative" : "neutral"}
            icon={Calendar}
          />
          <StatCard
            title="Urgent"
            value={urgentTrials.length.toString()}
            change="Within 3 days"
            changeType={urgentTrials.length > 0 ? "negative" : "neutral"}
            icon={AlertTriangle}
          />
          <StatCard
            title="Potential Charges"
            value={formatCurrency(potentialCharges)}
            change="If not cancelled"
            changeType={potentialCharges > 0 ? "negative" : "neutral"}
            icon={DollarSign}
          />
        </div>

        {trials.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16">
            <Clock className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-lg font-medium text-muted-foreground">
              No active trials
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your trial subscriptions will appear here
            </p>
          </div>
        ) : (
          <>
            {urgentTrials.length > 0 && (
              <div className="mb-8">
                <div className="mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <h2 className="text-lg font-semibold text-foreground">
                    Requires Immediate Attention
                  </h2>
                </div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {urgentTrials.map((trial) => (
                    <TrialCard
                      key={trial.id}
                      subscription={trial}
                      onCancel={handleCancelTrial}
                      onSetReminder={handleSetReminder}
                    />
                  ))}
                </div>
              </div>
            )}

            {trials.filter(
              (t) =>
                getDaysUntil(t.trialEndDate!) > 3 &&
                getDaysUntil(t.trialEndDate!) >= 0
            ).length > 0 && (
              <div className="mb-8">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Active Trials
                </h2>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {trials
                    .filter(
                      (t) =>
                        getDaysUntil(t.trialEndDate!) > 3 &&
                        getDaysUntil(t.trialEndDate!) >= 0
                    )
                    .map((trial) => (
                      <TrialCard
                        key={trial.id}
                        subscription={trial}
                        onCancel={handleCancelTrial}
                        onSetReminder={handleSetReminder}
                      />
                    ))}
                </div>
              </div>
            )}

            {trials.filter((t) => getDaysUntil(t.trialEndDate!) < 0).length >
              0 && (
              <div>
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Expired Trials
                </h2>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {trials
                    .filter((t) => getDaysUntil(t.trialEndDate!) < 0)
                    .map((trial) => (
                      <TrialCard
                        key={trial.id}
                        subscription={trial}
                        onCancel={handleCancelTrial}
                      />
                    ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  )
}
