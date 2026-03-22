type SubscriptionUser = {
  plan: "FREE" | "TRIAL" | "PRO"
  trialEndsAt: Date | null
  stripeCurrentPeriodEnd: Date | null
}

export function isTrialActive(user: SubscriptionUser): boolean {
  return (
    user.plan === "TRIAL" &&
    user.trialEndsAt !== null &&
    new Date(user.trialEndsAt) > new Date()
  )
}

export function isSubscribed(user: SubscriptionUser): boolean {
  return (
    user.plan === "PRO" &&
    user.stripeCurrentPeriodEnd !== null &&
    new Date(user.stripeCurrentPeriodEnd) > new Date()
  )
}

export function hasAccess(user: SubscriptionUser): boolean {
  return isTrialActive(user) || isSubscribed(user)
}

export function daysLeftInTrial(user: SubscriptionUser): number {
  if (!user.trialEndsAt || user.plan !== "TRIAL") return 0

  const now = new Date()
  const end = new Date(user.trialEndsAt)
  const diff = end.getTime() - now.getTime()
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))

  return Math.max(0, days)
}
