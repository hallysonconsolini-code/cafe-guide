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
import {
  Coffee,
  CupSoda,
  Flame,
  Snowflake,
  Timer,
  Lock,
  Play,
} from "lucide-react"

const FREE_METHODS = ["coado", "prensa-francesa", "espresso"]

const METHOD_ICONS: Record<string, React.ReactNode> = {
  coado: <Coffee className="size-6 text-accent" />,
  "prensa-francesa": <Timer className="size-6 text-accent" />,
  espresso: <Flame className="size-6 text-accent" />,
  aeropress: <CupSoda className="size-6 text-accent" />,
  chemex: <Coffee className="size-6 text-accent" />,
  moka: <Flame className="size-6 text-accent" />,
  "cold-brew": <Snowflake className="size-6 text-accent" />,
  sifao: <Timer className="size-6 text-accent" />,
}

export default async function MethodsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [user, methods] = await Promise.all([
    db.user.findUnique({
      where: { id: session.user.id },
      select: { plan: true },
    }),
    db.method.findMany({
      orderBy: { name: "asc" },
    }),
  ])

  const plan = user?.plan ?? "FREE"
  const hasFullAccess = plan === "PRO" || plan === "TRIAL"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Métodos de Preparo
        </h1>
        <p className="text-sm text-muted-foreground">
          Explore diferentes formas de preparar seu café
        </p>
      </div>

      {/* Plan indicator */}
      {!hasFullAccess && (
        <div className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3">
          <p className="text-sm text-accent">
            Plano gratuito: 3 métodos disponíveis.{" "}
            <Link
              href="/settings/billing"
              className="font-medium underline underline-offset-2"
            >
              Assine o PRO
            </Link>{" "}
            para desbloquear todos.
          </p>
        </div>
      )}

      {/* Methods Grid */}
      {methods.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Coffee className="size-12 text-muted-foreground/50" />
          <p className="mt-4 text-lg font-medium text-foreground">
            Nenhum método cadastrado
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Os métodos serão adicionados em breve.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {methods.map((method) => {
            const isLocked =
              !hasFullAccess && !FREE_METHODS.includes(method.slug)

            return (
              <Card
                key={method.id}
                className={`relative transition-colors ${
                  isLocked
                    ? "opacity-60"
                    : "hover:ring-accent/30"
                }`}
              >
                {isLocked && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-background/80 backdrop-blur-sm">
                    <Lock className="size-6 text-muted-foreground" />
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      Disponível no PRO
                    </p>
                    <Link href="/settings/billing" className="mt-2">
                      <Button size="xs" variant="default">
                        Desbloquear
                      </Button>
                    </Link>
                  </div>
                )}

                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15">
                      {METHOD_ICONS[method.slug] ?? (
                        <Coffee className="size-6 text-accent" />
                      )}
                    </div>
                    <div>
                      <CardTitle>{method.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">
                        1:{method.defaultRatio}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {method.description}
                  </p>

                  <div className="flex gap-2 text-xs text-muted-foreground">
                    <span>Moagem: {method.defaultGrindSize}</span>
                    <span>|</span>
                    <span>{method.defaultTemperature}°C</span>
                  </div>

                  {!isLocked && (
                    <Link href={`/recipes/new?method=${method.slug}`}>
                      <Button variant="outline" size="sm" className="w-full">
                        <Play className="size-3" data-icon="inline-start" />
                        Preparar
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
