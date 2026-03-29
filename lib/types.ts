export type BillingCycle = "monthly" | "yearly" | "weekly" | "quarterly"

export type Category = 
  | "entertainment"
  | "productivity"
  | "utilities"
  | "health"
  | "education"
  | "finance"
  | "shopping"
  | "social"
  | "other"

export interface Subscription {
  id: string
  name: string
  price: number
  currency: string
  billingCycle: BillingCycle
  nextBillingDate: string
  category: Category
  paymentMethod: string
  isTrial: boolean
  trialEndDate?: string
  autoRenew: boolean
  notes?: string
  createdAt: string
  logo?: string
}

export interface SpendingData {
  month: string
  amount: number
}

export interface CategoryData {
  category: Category
  amount: number
  count: number
}
