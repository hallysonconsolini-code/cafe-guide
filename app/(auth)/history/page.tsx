"use client"

import { useQuery } from "@tanstack/react-query"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coffee, Calendar, Star } from "lucide-react"

interface BrewEntry {
  id: string
  brewedAt: string
  rating: number | null
  notes: string | null
  recipe: {
    name: string
    methodType: string
    coffeeAmount: number
    waterAmount: number
  }
}

async function fetchHistory(): Promise<BrewEntry[]> {
  const res = await fetch("/api/brew-history")
  if (!res.ok) throw new Error("Erro ao carregar histórico")
  return res.json()
}

function StarRating({ rating }: { rating: number | null }) {
  if (!rating) return <span className="text-xs text-muted-foreground">Sem avaliação</span>

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-3.5 ${
            i < rating
              ? "fill-accent text-accent"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  )
}

export default function HistoryPage() {
  const { data: history = [], isLoading } = useQuery({
    queryKey: ["brew-history"],
    queryFn: fetchHistory,
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Histórico de Preparos
        </h1>
        <p className="text-sm text-muted-foreground">
          {history.length}{" "}
          {history.length === 1 ? "preparo registrado" : "preparos registrados"}
        </p>
      </div>

      {/* History List */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="h-20" />
            </Card>
          ))}
        </div>
      ) : history.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Coffee className="size-12 text-muted-foreground/50" />
            <p className="mt-4 text-lg font-medium text-foreground">
              Nenhum preparo registrado
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Seus preparos aparecerão aqui depois que você fizer seu primeiro café.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {history.map((brew) => {
            const date = new Date(brew.brewedAt)
            return (
              <Card key={brew.id}>
                <CardContent className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                    <Coffee className="size-5 text-accent" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">
                        {brew.recipe.name}
                      </p>
                      <Badge variant="secondary">
                        {brew.recipe.methodType}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        {new Intl.DateTimeFormat("pt-BR", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        }).format(date)}
                      </span>
                      <span>
                        {brew.recipe.coffeeAmount}g / {brew.recipe.waterAmount}ml
                      </span>
                    </div>
                    {brew.notes && (
                      <p className="text-xs text-muted-foreground italic">
                        &ldquo;{brew.notes}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="shrink-0">
                    <StarRating rating={brew.rating} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
