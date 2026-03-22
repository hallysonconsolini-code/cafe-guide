import Link from "next/link"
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
import { Check, X, Crown, Sparkles, Coffee } from "lucide-react"

const plans = [
  {
    name: "Gratuito",
    price: "R$0",
    period: "/mês",
    description: "Para curiosos do café",
    icon: Coffee,
    highlighted: false,
    cta: "Começar Grátis",
    ctaHref: "/login",
    features: [
      { text: "3 métodos de preparo", included: true },
      { text: "Até 10 receitas", included: true },
      { text: "Timer básico", included: true },
      { text: "Histórico de preparos", included: true },
      { text: "Personalização de etapas", included: false },
      { text: "Exportar receitas", included: false },
      { text: "Todos os métodos", included: false },
    ],
  },
  {
    name: "Trial",
    price: "R$0",
    period: "/14 dias",
    description: "Experimente tudo sem compromisso",
    icon: Sparkles,
    highlighted: false,
    badge: "14 dias grátis",
    cta: "Experimentar Grátis",
    ctaHref: "/login",
    features: [
      { text: "Todos os métodos de preparo", included: true },
      { text: "Receitas ilimitadas", included: true },
      { text: "Timer avançado com alertas", included: true },
      { text: "Histórico de preparos", included: true },
      { text: "Personalização de etapas", included: true },
      { text: "Exportar receitas", included: true },
      { text: "Suporte prioritário", included: false },
    ],
  },
  {
    name: "PRO",
    price: "R$14,90",
    period: "/mês",
    description: "Para baristas dedicados",
    icon: Crown,
    highlighted: true,
    badge: "Mais popular",
    cta: "Assinar PRO",
    ctaHref: "/login",
    features: [
      { text: "Todos os métodos de preparo", included: true },
      { text: "Receitas ilimitadas", included: true },
      { text: "Timer avançado com alertas", included: true },
      { text: "Histórico de preparos", included: true },
      { text: "Personalização de etapas", included: true },
      { text: "Exportar receitas", included: true },
      { text: "Suporte prioritário", included: true },
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="size-8"
              aria-hidden="true"
            >
              <path
                d="M6 12h16v10a6 6 0 01-6 6h-4a6 6 0 01-6-6V12z"
                className="fill-primary"
              />
              <path
                d="M22 14h2a4 4 0 010 8h-2"
                className="stroke-accent"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M10 4c0 2 2 3 2 5M14 4c0 2 2 3 2 5M18 4c0 2 2 3 2 5"
                className="stroke-accent"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.6"
              />
              <rect
                x="4"
                y="28"
                width="20"
                height="2"
                rx="1"
                className="fill-muted"
              />
            </svg>
            <span className="text-lg font-semibold text-foreground">
              Café Guide
            </span>
          </Link>
          <Link href="/login">
            <Button variant="ghost">Entrar</Button>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          O café perfeito começa aqui
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Escolha o plano ideal e transforme cada xícara em uma experiência
          única. Receitas guiadas, timers inteligentes e muito mais.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <Card
                key={plan.name}
                className={`relative flex flex-col ${
                  plan.highlighted ? "ring-2 ring-accent" : ""
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge
                      variant="default"
                      className={
                        plan.highlighted
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }
                    >
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Icon className="size-5 text-accent" />
                    <CardTitle>{plan.name}</CardTitle>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 space-y-6">
                  <p className="text-4xl font-bold text-foreground">
                    {plan.price}
                    <span className="text-base font-normal text-muted-foreground">
                      {plan.period}
                    </span>
                  </p>

                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.text}
                        className="flex items-start gap-2 text-sm"
                      >
                        {feature.included ? (
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                        ) : (
                          <X className="mt-0.5 size-4 shrink-0 text-muted-foreground/40" />
                        )}
                        <span
                          className={
                            feature.included
                              ? "text-foreground"
                              : "text-muted-foreground/60"
                          }
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Link href={plan.ctaHref} className="w-full">
                    <Button
                      className="w-full"
                      variant={plan.highlighted ? "default" : "outline"}
                      size="lg"
                    >
                      {plan.highlighted && (
                        <Crown
                          className="size-4"
                          data-icon="inline-start"
                        />
                      )}
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            )
          })}
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Todos os planos incluem atualizações gratuitas. Cancele a qualquer momento.
        </p>
      </div>
    </div>
  )
}
