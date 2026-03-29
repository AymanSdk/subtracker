"use client"

import { useState, useMemo } from "react"
import { Plus, Search, Filter } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SubscriptionTable } from "@/components/subscription-table"
import { SubscriptionModal } from "@/components/subscription-modal"
import { useSubscriptions } from "@/lib/subscription-store"
import { Subscription, Category } from "@/lib/types"
import { getMonthlyTotal, formatCurrency } from "@/lib/data"

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Categories" },
  { value: "entertainment", label: "Entertainment" },
  { value: "productivity", label: "Productivity" },
  { value: "utilities", label: "Utilities" },
  { value: "health", label: "Health & Fitness" },
  { value: "education", label: "Education" },
  { value: "finance", label: "Finance" },
  { value: "shopping", label: "Shopping" },
  { value: "social", label: "Social" },
  { value: "other", label: "Other" },
]

export default function SubscriptionsPage() {
  const { subscriptions, addSubscription, updateSubscription, deleteSubscription } =
    useSubscriptions()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "trial">("all")

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((sub) => {
      const matchesSearch = sub.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
      const matchesCategory =
        categoryFilter === "all" || sub.category === categoryFilter
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "trial" && sub.isTrial) ||
        (statusFilter === "active" && !sub.isTrial)
      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [subscriptions, searchQuery, categoryFilter, statusFilter])

  const monthlyTotal = getMonthlyTotal(filteredSubscriptions)

  const handleAddSubscription = (data: Partial<Subscription>) => {
    addSubscription(data as Omit<Subscription, "id" | "createdAt">)
    setIsAddModalOpen(false)
  }

  return (
    <AppShell>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Subscriptions
            </h1>
            <p className="mt-1 text-muted-foreground">
              Manage all your recurring payments
            </p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Subscription
          </Button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Total Subscriptions</p>
            <p className="mt-1 text-2xl font-semibold text-card-foreground">
              {filteredSubscriptions.length}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Monthly Total</p>
            <p className="mt-1 text-2xl font-semibold text-primary">
              {formatCurrency(monthlyTotal)}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="mt-1 text-2xl font-semibold text-card-foreground">
              {filteredSubscriptions.filter((s) => !s.isTrial).length}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Free Trials</p>
            <p className="mt-1 text-2xl font-semibold text-warning">
              {filteredSubscriptions.filter((s) => s.isTrial).length}
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search subscriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-3">
            <Select
              value={categoryFilter}
              onValueChange={(value) =>
                setCategoryFilter(value as Category | "all")
              }
            >
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                setStatusFilter(value as "all" | "active" | "trial")
              }
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="trial">Trials</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredSubscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16">
            <p className="text-lg font-medium text-muted-foreground">
              No subscriptions found
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {searchQuery || categoryFilter !== "all" || statusFilter !== "all"
                ? "Try adjusting your filters"
                : "Add your first subscription to get started"}
            </p>
            {!searchQuery && categoryFilter === "all" && statusFilter === "all" && (
              <Button className="mt-4" onClick={() => setIsAddModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Subscription
              </Button>
            )}
          </div>
        ) : (
          <SubscriptionTable
            subscriptions={filteredSubscriptions}
            onUpdate={updateSubscription}
            onDelete={deleteSubscription}
          />
        )}
      </div>

      <SubscriptionModal
        open={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        onSave={handleAddSubscription}
      />
    </AppShell>
  )
}
