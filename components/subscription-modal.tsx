"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Subscription, BillingCycle, Category } from "@/lib/types"

interface SubscriptionModalProps {
  subscription?: Subscription
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (data: Partial<Subscription>) => void
}

const categories: { value: Category; label: string }[] = [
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

const billingCycles: { value: BillingCycle; label: string }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "yearly", label: "Yearly" },
]

export function SubscriptionModal({
  subscription,
  open,
  onOpenChange,
  onSave,
}: SubscriptionModalProps) {
  const isEditing = !!subscription
  const [formData, setFormData] = useState({
    name: subscription?.name || "",
    price: subscription?.price?.toString() || "",
    currency: subscription?.currency || "USD",
    billingCycle: subscription?.billingCycle || "monthly",
    nextBillingDate: subscription?.nextBillingDate || "",
    category: subscription?.category || "other",
    paymentMethod: subscription?.paymentMethod || "",
    isTrial: subscription?.isTrial || false,
    trialEndDate: subscription?.trialEndDate || "",
    autoRenew: subscription?.autoRenew ?? true,
    notes: subscription?.notes || "",
    logo: subscription?.logo || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formData,
      price: parseFloat(formData.price) || 0,
      logo: formData.logo || formData.name.charAt(0).toUpperCase(),
    } as Partial<Subscription>)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Subscription" : "Add Subscription"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Netflix, Spotify, etc."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logo">Logo Letter</Label>
              <Input
                id="logo"
                value={formData.logo}
                onChange={(e) =>
                  setFormData({ ...formData, logo: e.target.value.slice(0, 2) })
                }
                placeholder="N"
                maxLength={2}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="9.99"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="billingCycle">Billing Cycle</Label>
              <Select
                value={formData.billingCycle}
                onValueChange={(value: BillingCycle) =>
                  setFormData({ ...formData, billingCycle: value })
                }
              >
                <SelectTrigger id="billingCycle">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {billingCycles.map((cycle) => (
                    <SelectItem key={cycle.value} value={cycle.value}>
                      {cycle.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value: Category) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="nextBillingDate">Next Billing Date</Label>
              <Input
                id="nextBillingDate"
                type="date"
                value={formData.nextBillingDate}
                onChange={(e) =>
                  setFormData({ ...formData, nextBillingDate: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="paymentMethod">Payment Method</Label>
            <Input
              id="paymentMethod"
              value={formData.paymentMethod}
              onChange={(e) =>
                setFormData({ ...formData, paymentMethod: e.target.value })
              }
              placeholder="Visa •••• 4242"
            />
          </div>

          <div className="space-y-4 rounded-lg border border-border p-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="isTrial">Free Trial</Label>
                <p className="text-xs text-muted-foreground">
                  Is this subscription currently in a trial period?
                </p>
              </div>
              <Switch
                id="isTrial"
                checked={formData.isTrial}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isTrial: checked })
                }
              />
            </div>

            {formData.isTrial && (
              <div className="space-y-2">
                <Label htmlFor="trialEndDate">Trial End Date</Label>
                <Input
                  id="trialEndDate"
                  type="date"
                  value={formData.trialEndDate}
                  onChange={(e) =>
                    setFormData({ ...formData, trialEndDate: e.target.value })
                  }
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoRenew">Auto-Renew</Label>
                <p className="text-xs text-muted-foreground">
                  Will this subscription renew automatically?
                </p>
              </div>
              <Switch
                id="autoRenew"
                checked={formData.autoRenew}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, autoRenew: checked })
                }
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? "Save Changes" : "Add Subscription"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
