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
  CardFooter,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Check,
  Crown,
  Sparkles,
  Zap,
} from "lucide-react"

const features = {
  FREE: [
    "3 métodos de preparo",
    "Até 10 receitas",
    "Timer básico",
  ],
  TRIAL: [
    "Todos os métodos de preparo",
    "Receitas ilimitadas",
    "Timer avançado com alertas",
    "Personalização de etapas",
    "Exportar receitas",
  ],
  PRO: [
    "Todos os métodos de preparo",
    "Receitas ilimitadas",
    "Timer avançado com alertas",
    "Personalização de etapas",
    "Exportar receitas",
    "Suporte prioritário",
    "Novos métodos em primeira mão",
  ],
}

export default async function BillingPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      plan: true,
      stripeCustomerId: true,
      stripeCurrentPeriodEnd: true,
      trialEndsAt: true,
    },
  })

  if (!user) redirect("/login")

  const isPro = user.plan === "PRO"

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings">
          <Button variant="ghost" size="icon-sm">
            <ArrowLeft className="size-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Assinatura
          </h1>
          <p className="text-sm text-muted-foreground">
            {isPro
              ? "Gerencie sua assinatura PRO"
              : "Escolha o plano ideal para você"}
          </p>
        </div>
      </div>

      {/* PRO: Manage subscription */}
      {isPro && user.stripeCustomerId && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Crown className="size-5 text-accent" />
              <CardTitle>Plano PRO ativo</CardTitle>
            </div>
            <CardDescription>
              Sua assinatura está ativa.{" "}
              {user.stripeCurrentPeriodEnd &&
                `Próxima cobrança: ${new Intl.DateTimeFormat("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }).format(user.stripeCurrentPeriodEnd)}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action="/api/billing/portal" method="POST">
              <Button variant="outline">
                Gerenciar no Stripe
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Pricing Cards */}
      {!isPro && (
        <div className="grid gap-6 md:grid-cols-3">
          {/* FREE */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Gratuito
                {user.plan === "FREE" && (
                  <Badge variant="outline">Atual</Badge>
                )}
              </CardTitle>
              <CardDescription>
                Para quem está começando
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-bold text-foreground">
                R$0
                <span className="text-sm font-normal text-muted-foreground">
                  /mês
                </span>
              </p>
              <ul className="space-y-2">
                {features.FREE.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" disabled>
                Plano atual
              </Button>
            </CardFooter>
          </Card>

          {/* TRIAL */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="size-4 text-accent" />
                Trial
                {user.plan === "TRIAL" && (
                  <Badge variant="secondary">Atual</Badge>
                )}
              </CardTitle>
              <CardDescription>
                14 dias para experimentar tudo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-bold text-foreground">
                R$0
                <span className="text-sm font-normal text-muted-foreground">
                  /14 dias
                </span>
              </p>
              <ul className="space-y-2">
                {features.TRIAL.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              {user.plan === "TRIAL" ? (
                <Button variant="outline" className="w-full" disabled>
                  Em uso
                </Button>
              ) : (
                <Button variant="outline" className="w-full" disabled>
                  Apenas novos cadastros
                </Button>
              )}
            </CardFooter>
          </Card>

          {/* PRO */}
          <Card className="relative ring-2 ring-accent">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge variant="default" className="bg-accent text-accent-foreground">
                Recomendado
              </Badge>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="size-4 text-accent" />
                PRO
              </CardTitle>
              <CardDescription>
                Para baristas dedicados
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-bold text-foreground">
                R$14,90
                <span className="text-sm font-normal text-muted-foreground">
                  /mês
                </span>
              </p>
              <ul className="space-y-2">
                {features.PRO.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <form action="/api/checkout" method="POST" className="w-full">
                <Button className="w-full">
                  <Crown className="size-4" data-icon="inline-start" />
                  Assinar PRO
                </Button>
              </form>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}
