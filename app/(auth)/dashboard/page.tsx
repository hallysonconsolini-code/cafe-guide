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
import { BookOpen, Coffee, Heart, Clock, Plus, Play } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const userId = session.user.id

  const [user, totalRecipes, totalBrews, favoriteCount, recentBrews] =
    await Promise.all([
      db.user.findUnique({
        where: { id: userId },
        select: { name: true, plan: true },
      }),
      db.recipe.count({ where: { userId } }),
      db.brewHistory.count({ where: { userId } }),
      db.recipe.count({ where: { userId, isFavorite: true } }),
      db.brewHistory.findMany({
        where: { userId },
        orderBy: { brewedAt: "desc" },
        take: 5,
        include: {
          recipe: {
            select: { name: true, methodType: true },
          },
        },
      }),
    ])

  const lastBrew = recentBrews[0] ?? null

  const stats = [
    {
      label: "Receitas",
      value: totalRecipes,
      icon: BookOpen,
    },
    {
      label: "Preparos",
      value: totalBrews,
      icon: Coffee,
    },
    {
      label: "Favoritas",
      value: favoriteCount,
      icon: Heart,
    },
    {
      label: "Último preparo",
      value: lastBrew
        ? new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "short",
          }).format(lastBrew.brewedAt)
        : "--",
      icon: Clock,
    },
  ]

  function renderStars(rating: number | null) {
    if (!rating) return <span className="text-muted-foreground">--</span>
    return (
      <span className="text-accent">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </span>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Olá, {user?.name?.split(" ")[0] ?? "Barista"} ☕
        </h1>
        <p className="mt-1 text-muted-foreground">
          Pronto para preparar um café incrível?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader className="flex-row items-center justify-between pb-2">
                <CardDescription>{stat.label}</CardDescription>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Link href="/recipes/new">
          <Button size="lg">
            <Plus className="size-4" data-icon="inline-start" />
            Nova Receita
          </Button>
        </Link>
        <Link href="/methods">
          <Button variant="outline" size="lg">
            <Play className="size-4" data-icon="inline-start" />
            Preparar Café
          </Button>
        </Link>
      </div>

      {/* Recent Brews */}
      <Card>
        <CardHeader>
          <CardTitle>Preparos recentes</CardTitle>
          <CardDescription>Seus últimos 5 preparos</CardDescription>
        </CardHeader>
        <CardContent>
          {recentBrews.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Nenhum preparo ainda. Comece preparando seu primeiro café!
            </p>
          ) : (
            <div className="space-y-3">
              {recentBrews.map((brew) => (
                <div
                  key={brew.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15">
                      <Coffee className="size-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {brew.recipe.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {brew.recipe.methodType}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Intl.DateTimeFormat("pt-BR", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          }).format(brew.brewedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm">{renderStars(brew.rating)}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
