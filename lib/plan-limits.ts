export const PLAN_LIMITS = {
  FREE: {
    methods: 3, // coado, prensa francesa, espresso basico
    maxRecipes: 10,
    canCustomizeSteps: false,
    canExport: false,
    timerType: "basic" as const,
  },
  TRIAL: {
    methods: Infinity,
    maxRecipes: Infinity,
    canCustomizeSteps: true,
    canExport: true,
    timerType: "advanced" as const,
  },
  PRO: {
    methods: Infinity,
    maxRecipes: Infinity,
    canCustomizeSteps: true,
    canExport: true,
    timerType: "advanced" as const,
  },
} as const

export type PlanType = keyof typeof PLAN_LIMITS

export function checkUsageLimit(
  plan: PlanType,
  resource: keyof typeof PLAN_LIMITS.FREE,
  currentUsage?: number
): boolean {
  const limit = PLAN_LIMITS[plan][resource]
  if (typeof limit === "number" && typeof currentUsage === "number") {
    return currentUsage < limit
  }
  return !!limit
}
