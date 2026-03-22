"use client"

import Link from "next/link"
import { type ReactNode } from "react"
import { Lock } from "lucide-react"

import { type PlanType, checkUsageLimit, PLAN_LIMITS } from "@/lib/plan-limits"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

interface PaywallGateProps {
  children: ReactNode
  feature: keyof typeof PLAN_LIMITS.FREE
  featureLabel: string
  plan: PlanType
  currentUsage?: number
  className?: string
}

function CoffeeIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-20", className)}
      aria-hidden="true"
    >
      {/* Steam lines */}
      <path
        d="M40 30 C40 22, 45 20, 45 12"
        stroke="#C4956A"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      >
        <animate
          attributeName="opacity"
          values="0.3;0.7;0.3"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M55 28 C55 18, 60 16, 60 8"
        stroke="#C4956A"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      >
        <animate
          attributeName="opacity"
          values="0.5;0.9;0.5"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M70 32 C70 24, 75 22, 75 14"
        stroke="#C4956A"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      >
        <animate
          attributeName="opacity"
          values="0.2;0.6;0.2"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
      {/* Cup body */}
      <rect
        x="28"
        y="38"
        width="60"
        height="50"
        rx="6"
        fill="#8B5E3C"
        opacity="0.9"
      />
      {/* Coffee liquid */}
      <rect
        x="32"
        y="44"
        width="52"
        height="38"
        rx="4"
        fill="#5C3317"
        opacity="0.8"
      />
      {/* Coffee surface highlight */}
      <ellipse cx="58" cy="48" rx="22" ry="4" fill="#7B4F2A" opacity="0.6" />
      {/* Cup handle */}
      <path
        d="M88 48 C100 48, 104 58, 104 66 C104 74, 100 80, 88 80"
        stroke="#8B5E3C"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <ellipse cx="58" cy="92" rx="40" ry="6" fill="#A0714F" opacity="0.7" />
      {/* Lock overlay */}
      <circle cx="58" cy="62" r="12" fill="#D4A574" opacity="0.9" />
      <rect x="53" y="60" width="10" height="8" rx="1.5" fill="#5C3317" />
      <path
        d="M55 60 V57 C55 54.5, 56.5 53, 58 53 C59.5 53, 61 54.5, 61 57 V60"
        stroke="#5C3317"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PaywallGate({
  children,
  feature,
  featureLabel,
  plan,
  currentUsage,
  className,
}: PaywallGateProps) {
  const hasAccess = checkUsageLimit(plan, feature, currentUsage)

  if (hasAccess) {
    return <>{children}</>
  }

  return (
    <Card
      className={cn(
        "border-amber-900/20 bg-gradient-to-br from-amber-50/80 to-orange-50/60 dark:from-amber-950/30 dark:to-orange-950/20",
        className
      )}
    >
      <CardHeader className="items-center text-center">
        <CoffeeIllustration className="mb-2" />
        <div className="flex items-center gap-2">
          <Lock className="size-4 text-amber-700 dark:text-amber-400" />
          <CardTitle className="text-amber-900 dark:text-amber-200">
            Recurso exclusivo
          </CardTitle>
        </div>
        <CardDescription className="text-amber-800/70 dark:text-amber-300/70">
          {featureLabel} esta disponivel no plano Pro. Faca upgrade para
          desbloquear todos os recursos.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-3">
        <ul className="space-y-1.5 text-sm text-amber-800/80 dark:text-amber-300/60">
          <li className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-amber-600/60" />
            Todos os metodos de preparo
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-amber-600/60" />
            Receitas ilimitadas
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-amber-600/60" />
            Timer avancado e exportacao
          </li>
        </ul>
      </CardContent>

      <CardFooter className="justify-center border-amber-900/10 bg-amber-100/40 dark:bg-amber-900/10">
        <Link href="/pricing">
          <Button
            size="lg"
            className="bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-700 dark:hover:bg-amber-600"
          >
            Fazer upgrade
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
