import { redirect } from "next/navigation"
import Link from "next/link"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, CreditCard, Crown } from "lucide-react"
import { daysLeftInTrial } from "@/lib/subscription"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      image: true,
      plan: true,
      trialEndsAt: true,
      stripeCustomerId: true,
      stripeCurrentPeriodEnd: true,
      createdAt: true,
    },
  })

  if (!user) redirect("/login")

  const planLabels: Record<string, string> = {
    FREE: "Gratuito",
    TRIAL: "Trial",
    PRO: "Profissional",
  }

  const planColors: Record<string, "default" | "secondary" | "outline"> = {
    FREE: "outline",
    TRIAL: "secondary",
    PRO: "default",
  }

  const trialDays =
    user.plan === "TRIAL"
      ? daysLeftInTrial({
          plan: user.plan,
          trialEndsAt: user.trialEndsAt,
          stripeCurrentPeriodEnd: null,
        })
      : 0

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Configurações
        </h1>
        <p className="text-sm text-muted-foreground">
          Gerencie seu perfil e assinatura
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <User className="size-5 text-accent" />
            <CardTitle>Perfil</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            {user.image ? (
              <img
                src={user.image}
                alt=""
                className="size-16 rounded-full ring-2 ring-border"
              />
            ) : (
              <div className="flex size-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                {(user.name?.[0] ?? user.email?.[0] ?? "U").toUpperCase()}
              </div>
            )}
            <div>
              <p className="text-lg font-medium text-foreground">
                {user.name ?? "Sem nome"}
              </p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
            Membro desde{" "}
            {new Intl.DateTimeFormat("pt-BR", {
              month: "long",
              year: "numeric",
            }).format(user.createdAt)}
          </div>
        </CardContent>
      </Card>

      {/* Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Crown className="size-5 text-accent" />
            <CardTitle>Plano</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-lg font-medium text-foreground">
                {planLabels[user.plan]}
              </p>
              <Badge variant={planColors[user.plan]}>{user.plan}</Badge>
            </div>
          </div>

          {user.plan === "TRIAL" && (
            <div className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3">
              <p className="text-sm text-accent">
                {trialDays > 0
                  ? `${trialDays} ${trialDays === 1 ? "dia restante" : "dias restantes"} no trial`
                  : "Trial expirado"}
              </p>
            </div>
          )}

          {user.plan === "PRO" && user.stripeCurrentPeriodEnd && (
            <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
              Próxima cobrança:{" "}
              {new Intl.DateTimeFormat("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              }).format(user.stripeCurrentPeriodEnd)}
            </div>
          )}

          <div className="flex gap-3">
            {user.plan !== "PRO" ? (
              <Link href="/settings/billing">
                <Button>
                  <CreditCard className="size-4" data-icon="inline-start" />
                  Assinar PRO
                </Button>
              </Link>
            ) : (
              <Link href="/settings/billing">
                <Button variant="outline">
                  <CreditCard className="size-4" data-icon="inline-start" />
                  Gerenciar Assinatura
                </Button>
              </Link>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
