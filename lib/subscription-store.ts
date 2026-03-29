"use client"

import useSWR, { mutate } from "swr"
import { Subscription } from "./types"
import { subscriptions as initialSubscriptions } from "./data"

const STORAGE_KEY = "subtrackr-subscriptions"

function getStoredSubscriptions(): Subscription[] {
  if (typeof window === "undefined") return initialSubscriptions
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return initialSubscriptions
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSubscriptions))
  return initialSubscriptions
}

function saveSubscriptions(subs: Subscription[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subs))
}

export function useSubscriptions() {
  const { data, isLoading } = useSWR<Subscription[]>(
    "subscriptions",
    () => getStoredSubscriptions(),
    {
      fallbackData: initialSubscriptions,
      revalidateOnFocus: false,
    }
  )

  const subscriptions = data || initialSubscriptions

  const addSubscription = (subscription: Omit<Subscription, "id" | "createdAt">) => {
    const newSub: Subscription = {
      ...subscription,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString().split("T")[0],
    }
    const updated = [...subscriptions, newSub]
    saveSubscriptions(updated)
    mutate("subscriptions", updated, false)
    return newSub
  }

  const updateSubscription = (id: string, updates: Partial<Subscription>) => {
    const updated = subscriptions.map((sub) =>
      sub.id === id ? { ...sub, ...updates } : sub
    )
    saveSubscriptions(updated)
    mutate("subscriptions", updated, false)
  }

  const deleteSubscription = (id: string) => {
    const updated = subscriptions.filter((sub) => sub.id !== id)
    saveSubscriptions(updated)
    mutate("subscriptions", updated, false)
  }

  return {
    subscriptions,
    isLoading,
    addSubscription,
    updateSubscription,
    deleteSubscription,
  }
}
