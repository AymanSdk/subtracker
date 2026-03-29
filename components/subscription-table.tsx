"use client"

import { useState } from "react"
import { MoreHorizontal, Pencil, Trash2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Subscription } from "@/lib/types"
import {
  formatCurrency,
  formatDate,
  getDaysUntil,
  getCategoryLabel,
} from "@/lib/data"
import { SubscriptionModal } from "./subscription-modal"
import { DeleteConfirmDialog } from "./delete-confirm-dialog"

interface SubscriptionTableProps {
  subscriptions: Subscription[]
  onUpdate: (id: string, updates: Partial<Subscription>) => void
  onDelete: (id: string) => void
}

export function SubscriptionTable({
  subscriptions,
  onUpdate,
  onDelete,
}: SubscriptionTableProps) {
  const [editingSub, setEditingSub] = useState<Subscription | null>(null)
  const [deletingSub, setDeletingSub] = useState<Subscription | null>(null)

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Name
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Price
                </th>
                <th className="hidden whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-muted-foreground md:table-cell">
                  Category
                </th>
                <th className="hidden whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-muted-foreground lg:table-cell">
                  Billing
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Next Payment
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {subscriptions.map((sub) => {
                const daysUntil = getDaysUntil(sub.nextBillingDate)
                const isUpcoming = daysUntil <= 7 && daysUntil >= 0

                return (
                  <tr
                    key={sub.id}
                    className="bg-card transition-colors hover:bg-secondary/30"
                  >
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-sm font-semibold text-primary">
                          {sub.logo}
                        </div>
                        <div>
                          <p className="font-medium text-card-foreground">
                            {sub.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {sub.paymentMethod}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <p className="font-semibold text-card-foreground">
                        {formatCurrency(sub.price)}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        /{sub.billingCycle}
                      </p>
                    </td>
                    <td className="hidden whitespace-nowrap px-6 py-4 md:table-cell">
                      <Badge variant="secondary">
                        {getCategoryLabel(sub.category)}
                      </Badge>
                    </td>
                    <td className="hidden whitespace-nowrap px-6 py-4 capitalize text-muted-foreground lg:table-cell">
                      {sub.billingCycle}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <p className="text-card-foreground">
                        {formatDate(sub.nextBillingDate)}
                      </p>
                      <p
                        className={`text-xs ${
                          isUpcoming ? "text-warning" : "text-muted-foreground"
                        }`}
                      >
                        {daysUntil === 0
                          ? "Today"
                          : daysUntil === 1
                          ? "Tomorrow"
                          : daysUntil < 0
                          ? "Overdue"
                          : `in ${daysUntil} days`}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      {sub.isTrial ? (
                        <Badge className="bg-warning/20 text-warning hover:bg-warning/30">
                          Trial
                        </Badge>
                      ) : sub.autoRenew ? (
                        <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Paused</Badge>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => setEditingSub(sub)}
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => setDeletingSub(sub)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editingSub && (
        <SubscriptionModal
          subscription={editingSub}
          open={!!editingSub}
          onOpenChange={(open) => !open && setEditingSub(null)}
          onSave={(updates) => {
            onUpdate(editingSub.id, updates)
            setEditingSub(null)
          }}
        />
      )}

      {deletingSub && (
        <DeleteConfirmDialog
          open={!!deletingSub}
          onOpenChange={(open) => !open && setDeletingSub(null)}
          subscriptionName={deletingSub.name}
          onConfirm={() => {
            onDelete(deletingSub.id)
            setDeletingSub(null)
          }}
        />
      )}
    </>
  )
}
