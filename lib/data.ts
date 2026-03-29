import { Subscription, SpendingData, CategoryData } from "./types"

export const subscriptions: Subscription[] = [
  {
    id: "1",
    name: "Netflix",
    price: 15.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-15",
    category: "entertainment",
    paymentMethod: "Visa •••• 4242",
    isTrial: false,
    autoRenew: true,
    createdAt: "2024-01-10",
    logo: "N",
  },
  {
    id: "2",
    name: "Spotify",
    price: 9.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-08",
    category: "entertainment",
    paymentMethod: "Visa •••• 4242",
    isTrial: false,
    autoRenew: true,
    createdAt: "2023-06-15",
    logo: "S",
  },
  {
    id: "3",
    name: "ChatGPT Plus",
    price: 20.00,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-02",
    category: "productivity",
    paymentMethod: "Mastercard •••• 8888",
    isTrial: false,
    autoRenew: true,
    createdAt: "2024-03-01",
    logo: "C",
  },
  {
    id: "4",
    name: "Figma",
    price: 144.00,
    currency: "USD",
    billingCycle: "yearly",
    nextBillingDate: "2026-09-20",
    category: "productivity",
    paymentMethod: "Visa •••• 4242",
    isTrial: false,
    autoRenew: true,
    createdAt: "2023-09-20",
    logo: "F",
  },
  {
    id: "5",
    name: "Adobe Creative Cloud",
    price: 54.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-12",
    category: "productivity",
    paymentMethod: "Visa •••• 4242",
    isTrial: true,
    trialEndDate: "2026-04-01",
    autoRenew: true,
    createdAt: "2026-03-01",
    logo: "A",
  },
  {
    id: "6",
    name: "iCloud+",
    price: 2.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-05",
    category: "utilities",
    paymentMethod: "Apple Pay",
    isTrial: false,
    autoRenew: true,
    createdAt: "2022-11-05",
    logo: "i",
  },
  {
    id: "7",
    name: "GitHub Copilot",
    price: 10.00,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-18",
    category: "productivity",
    paymentMethod: "Mastercard •••• 8888",
    isTrial: false,
    autoRenew: true,
    createdAt: "2024-06-18",
    logo: "G",
  },
  {
    id: "8",
    name: "Notion",
    price: 96.00,
    currency: "USD",
    billingCycle: "yearly",
    nextBillingDate: "2026-11-01",
    category: "productivity",
    paymentMethod: "Visa •••• 4242",
    isTrial: false,
    autoRenew: true,
    createdAt: "2023-11-01",
    logo: "N",
  },
  {
    id: "9",
    name: "Headspace",
    price: 12.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-22",
    category: "health",
    paymentMethod: "Visa •••• 4242",
    isTrial: true,
    trialEndDate: "2026-04-05",
    autoRenew: true,
    createdAt: "2026-03-22",
    logo: "H",
  },
  {
    id: "10",
    name: "LinkedIn Premium",
    price: 29.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-28",
    category: "social",
    paymentMethod: "Mastercard •••• 8888",
    isTrial: true,
    trialEndDate: "2026-04-10",
    autoRenew: false,
    createdAt: "2026-03-28",
    logo: "L",
  },
  {
    id: "11",
    name: "AWS",
    price: 45.00,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-01",
    category: "utilities",
    paymentMethod: "Visa •••• 4242",
    isTrial: false,
    autoRenew: true,
    createdAt: "2024-02-01",
    logo: "A",
  },
  {
    id: "12",
    name: "Disney+",
    price: 13.99,
    currency: "USD",
    billingCycle: "monthly",
    nextBillingDate: "2026-04-20",
    category: "entertainment",
    paymentMethod: "Visa •••• 4242",
    isTrial: false,
    autoRenew: true,
    createdAt: "2024-08-20",
    logo: "D",
  },
]

export const spendingHistory: SpendingData[] = [
  { month: "Oct", amount: 189.50 },
  { month: "Nov", amount: 195.20 },
  { month: "Dec", amount: 215.80 },
  { month: "Jan", amount: 205.40 },
  { month: "Feb", amount: 198.90 },
  { month: "Mar", amount: 215.92 },
]

export const categoryDistribution: CategoryData[] = [
  { category: "entertainment", amount: 39.97, count: 3 },
  { category: "productivity", amount: 104.99, count: 5 },
  { category: "utilities", amount: 47.99, count: 2 },
  { category: "health", amount: 12.99, count: 1 },
  { category: "social", amount: 29.99, count: 1 },
]

export function getMonthlyTotal(subs: Subscription[]): number {
  return subs.reduce((total, sub) => {
    if (sub.billingCycle === "monthly") {
      return total + sub.price
    } else if (sub.billingCycle === "yearly") {
      return total + sub.price / 12
    } else if (sub.billingCycle === "weekly") {
      return total + sub.price * 4.33
    } else if (sub.billingCycle === "quarterly") {
      return total + sub.price / 3
    }
    return total
  }, 0)
}

export function getYearlyProjection(subs: Subscription[]): number {
  return getMonthlyTotal(subs) * 12
}

export function getUpcomingPayments(subs: Subscription[], days: number = 7): Subscription[] {
  const today = new Date()
  const futureDate = new Date(today)
  futureDate.setDate(today.getDate() + days)
  
  return subs
    .filter((sub) => {
      const billingDate = new Date(sub.nextBillingDate)
      return billingDate >= today && billingDate <= futureDate
    })
    .sort((a, b) => new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime())
}

export function getExpiringTrials(subs: Subscription[], days: number = 7): Subscription[] {
  const today = new Date()
  const futureDate = new Date(today)
  futureDate.setDate(today.getDate() + days)
  
  return subs
    .filter((sub) => {
      if (!sub.isTrial || !sub.trialEndDate) return false
      const trialEnd = new Date(sub.trialEndDate)
      return trialEnd >= today && trialEnd <= futureDate
    })
    .sort((a, b) => new Date(a.trialEndDate!).getTime() - new Date(b.trialEndDate!).getTime())
}

export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function getDaysUntil(dateString: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(dateString)
  target.setHours(0, 0, 0, 0)
  const diffTime = target.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    entertainment: "Entertainment",
    productivity: "Productivity",
    utilities: "Utilities",
    health: "Health & Fitness",
    education: "Education",
    finance: "Finance",
    shopping: "Shopping",
    social: "Social",
    other: "Other",
  }
  return labels[category] || category
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    entertainment: "bg-chart-1",
    productivity: "bg-chart-2",
    utilities: "bg-chart-3",
    health: "bg-chart-4",
    education: "bg-chart-5",
    finance: "bg-primary",
    shopping: "bg-warning",
    social: "bg-chart-1",
    other: "bg-muted-foreground",
  }
  return colors[category] || "bg-muted-foreground"
}
