"use client"

import Link from "next/link"
import { Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { type PlanType } from "@/lib/plan-limits"
import { daysLeftInTrial } from "@/lib/subscription"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

const TRIAL_DURATION_DAYS = 7

interface TrialBannerProps {
  plan: PlanType
  trialEndsAt: Date | null
  className?: string
}

export function TrialBanner({ plan, trialEndsAt, className }: TrialBannerProps) {
  if (plan !== "TRIAL" || !trialEndsAt) {
    return null
  }

  const daysLeft = daysLeftInTrial({
    plan,
    trialEndsAt,
    stripeCurrentPeriodEnd: null,
  })

  const elapsed = TRIAL_DURATION_DAYS - daysLeft
  const progressPercent = Math.min(
    100,
    Math.round((elapsed / TRIAL_DURATION_DAYS) * 100)
  )

  const isUrgent = daysLeft <= 2

  return (
    <div
      className={cn(
        "rounded-xl border px-4 py-3",
        isUrgent
          ? "border-red-300/60 bg-gradient-to-r from-red-50 to-orange-50 dark:border-red-800/40 dark:from-red-950/30 dark:to-orange-950/20"
          : "border-amber-300/60 bg-gradient-to-r from-amber-50 to-yellow-50 dark:border-amber-800/40 dark:from-amber-950/30 dark:to-yellow-950/20",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock
            className={cn(
              "size-4",
              isUrgent
                ? "text-red-600 dark:text-red-400"
                : "text-amber-700 dark:text-amber-400"
            )}
          />
          <span
            className={cn(
              "text-sm font-medium",
              isUrgent
                ? "text-red-800 dark:text-red-300"
                : "text-amber-900 dark:text-amber-200"
            )}
          >
            {daysLeft === 0
              ? "Seu trial expira hoje!"
              : daysLeft === 1
                ? "Resta 1 dia de trial"
                : `Restam ${daysLeft} dias de trial`}
          </span>
        </div>

        <Link
          href="/pricing"
          className={cn(
            "text-sm font-semibold underline-offset-2 hover:underline",
            isUrgent
              ? "text-red-700 dark:text-red-400"
              : "text-amber-800 dark:text-amber-300"
          )}
        >
          Fazer upgrade
        </Link>
      </div>

      <div className="mt-2.5">
        <Progress
          value={progressPercent}
          className={cn(
            "[&_[data-slot=progress-track]]:h-1.5",
            isUrgent
              ? "[&_[data-slot=progress-indicator]]:bg-red-500 [&_[data-slot=progress-track]]:bg-red-200 dark:[&_[data-slot=progress-indicator]]:bg-red-400 dark:[&_[data-slot=progress-track]]:bg-red-900/40"
              : "[&_[data-slot=progress-indicator]]:bg-amber-600 [&_[data-slot=progress-track]]:bg-amber-200 dark:[&_[data-slot=progress-indicator]]:bg-amber-500 dark:[&_[data-slot=progress-track]]:bg-amber-900/40"
          )}
        >
          <ProgressLabel
            className={cn(
              "text-xs",
              isUrgent
                ? "text-red-700/70 dark:text-red-400/70"
                : "text-amber-800/70 dark:text-amber-300/70"
            )}
          >
            Periodo de avaliacao
          </ProgressLabel>
          <ProgressValue
            className={cn(
              "text-xs",
              isUrgent
                ? "text-red-700/70 dark:text-red-400/70"
                : "text-amber-800/70 dark:text-amber-300/70"
            )}
          />
        </Progress>
      </div>
    </div>
  )
}
