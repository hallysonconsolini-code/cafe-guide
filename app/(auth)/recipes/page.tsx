"use client"

import { useState } from "react"
import Link from "next/link"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Heart,
  Pencil,
  Trash2,
  Coffee,
  Droplets,
  Clock,
  Filter,
} from "lucide-react"
import { toast } from "sonner"

interface Recipe {
  id: string
  name: string
  methodType: string
  coffeeAmount: number
  waterAmount: number
  grindSize: string
  temperature: number
  totalTime: number
  isFavorite: boolean
  steps: Array<{ instruction: string; timerSeconds: number }>
}

const METHOD_TYPES = [
  "Todos",
  "Coado",
  "Prensa Francesa",
  "Espresso",
  "Aeropress",
  "Chemex",
  "Moka",
  "Cold Brew",
  "Sifão",
]

async function fetchRecipes(): Promise<Recipe[]> {
  const res = await fetch("/api/recipes")
  if (!res.ok) throw new Error("Erro ao carregar receitas")
  return res.json()
}

export default function RecipesPage() {
  const [filter, setFilter] = useState("Todos")
  const queryClient = useQueryClient()

  const { data: recipes = [], isLoading } = useQuery({
    queryKey: ["recipes"],
    queryFn: fetchRecipes,
  })

  const toggleFavorite = useMutation({
    mutationFn: async ({
      id,
      isFavorite,
    }: {
      id: string
      isFavorite: boolean
    }) => {
      const res = await fetch(`/api/recipes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFavorite: !isFavorite }),
      })
      if (!res.ok) throw new Error("Erro ao atualizar")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recipes"] })
    },
  })

  const deleteRecipe = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/recipes/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Erro ao excluir")
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recipes"] })
      toast.success("Receita excluída")
    },
  })

  const filtered =
    filter === "Todos"
      ? recipes
      : recipes.filter((r) => r.methodType === filter)

  function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, "0")}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Receitas
          </h1>
          <p className="text-sm text-muted-foreground">
            {recipes.length} {recipes.length === 1 ? "receita" : "receitas"} salvas
          </p>
        </div>
        <Link href="/recipes/new">
          <Button>
            <Plus className="size-4" data-icon="inline-start" />
            Nova Receita
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter className="size-4 text-muted-foreground" />
        {METHOD_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              filter === type
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="h-48" />
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Coffee className="size-12 text-muted-foreground/50" />
          <p className="mt-4 text-lg font-medium text-foreground">
            Nenhuma receita encontrada
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {filter !== "Todos"
              ? `Nenhuma receita do tipo "${filter}"`
              : "Crie sua primeira receita para começar"}
          </p>
          <Link href="/recipes/new" className="mt-4">
            <Button>
              <Plus className="size-4" data-icon="inline-start" />
              Criar Receita
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((recipe) => (
            <Card
              key={recipe.id}
              className="group relative transition-colors hover:ring-accent/30"
            >
              <CardHeader className="flex-row items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="line-clamp-1">{recipe.name}</CardTitle>
                  <Badge variant="secondary">{recipe.methodType}</Badge>
                </div>
                <button
                  onClick={() =>
                    toggleFavorite.mutate({
                      id: recipe.id,
                      isFavorite: recipe.isFavorite,
                    })
                  }
                  className="rounded-lg p-1 transition-colors hover:bg-muted"
                >
                  <Heart
                    className={`size-4 ${
                      recipe.isFavorite
                        ? "fill-accent text-accent"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              </CardHeader>

              <CardContent className="space-y-3">
                {/* Amounts */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Coffee className="size-3.5 text-accent" />
                    {recipe.coffeeAmount}g
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Droplets className="size-3.5 text-accent" />
                    {recipe.waterAmount}ml
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5 text-accent" />
                    {formatTime(recipe.totalTime)}
                  </span>
                </div>

                {/* Ratio */}
                <p className="text-xs text-muted-foreground">
                  Proporção 1:{Math.round(recipe.waterAmount / recipe.coffeeAmount)}
                </p>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  <Link href={`/recipes/new?edit=${recipe.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <Pencil className="size-3" data-icon="inline-start" />
                      Editar
                    </Button>
                  </Link>
                  <Button
                    variant="destructive"
                    size="icon-sm"
                    onClick={() => {
                      if (confirm("Excluir esta receita?")) {
                        deleteRecipe.mutate(recipe.id)
                      }
                    }}
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
