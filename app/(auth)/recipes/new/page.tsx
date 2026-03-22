"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Plus, Trash2, Save, Clock } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface Step {
  instruction: string
  timerSeconds: number
}

interface MethodDefaults {
  slug: string
  name: string
  defaultRatio: number
  defaultGrindSize: string
  defaultTemperature: number
  steps: Step[]
}

const METHOD_OPTIONS = [
  "Coado",
  "Prensa Francesa",
  "Espresso",
  "Aeropress",
  "Chemex",
  "Moka",
  "Cold Brew",
  "Sifão",
]

const METHOD_DEFAULTS: Record<string, Partial<MethodDefaults>> = {
  Coado: {
    defaultRatio: 15,
    defaultGrindSize: "Médio",
    defaultTemperature: 93,
    steps: [
      { instruction: "Aqueça a água a 93°C", timerSeconds: 0 },
      { instruction: "Molhe o filtro e descarte a água", timerSeconds: 15 },
      { instruction: "Adicione o café e faça a pré-infusão", timerSeconds: 30 },
      { instruction: "Despeje a água em movimentos circulares", timerSeconds: 120 },
      { instruction: "Aguarde a extração finalizar", timerSeconds: 60 },
    ],
  },
  "Prensa Francesa": {
    defaultRatio: 15,
    defaultGrindSize: "Grosso",
    defaultTemperature: 95,
    steps: [
      { instruction: "Aqueça a água a 95°C", timerSeconds: 0 },
      { instruction: "Adicione o café na prensa", timerSeconds: 10 },
      { instruction: "Despeje a água e mexa suavemente", timerSeconds: 15 },
      { instruction: "Coloque a tampa e aguarde", timerSeconds: 240 },
      { instruction: "Pressione o êmbolo lentamente", timerSeconds: 20 },
    ],
  },
  Espresso: {
    defaultRatio: 2,
    defaultGrindSize: "Extra fino",
    defaultTemperature: 92,
    steps: [
      { instruction: "Moa os grãos na finura extra fina", timerSeconds: 0 },
      { instruction: "Dose e distribua no portafiltro", timerSeconds: 10 },
      { instruction: "Tampe com pressão uniforme", timerSeconds: 5 },
      { instruction: "Extraia por 25-30 segundos", timerSeconds: 28 },
    ],
  },
  Aeropress: {
    defaultRatio: 15,
    defaultGrindSize: "Médio-fino",
    defaultTemperature: 85,
    steps: [
      { instruction: "Aqueça a água a 85°C", timerSeconds: 0 },
      { instruction: "Monte o Aeropress invertido e adicione café", timerSeconds: 15 },
      { instruction: "Despeje a água e mexa", timerSeconds: 10 },
      { instruction: "Aguarde a infusão", timerSeconds: 60 },
      { instruction: "Inverta e pressione", timerSeconds: 30 },
    ],
  },
  Chemex: {
    defaultRatio: 16,
    defaultGrindSize: "Médio-grosso",
    defaultTemperature: 94,
    steps: [
      { instruction: "Coloque o filtro e molhe com água quente", timerSeconds: 15 },
      { instruction: "Adicione o café e faça pré-infusão", timerSeconds: 45 },
      { instruction: "Despeje água em círculos lentos", timerSeconds: 120 },
      { instruction: "Aguarde drenar completamente", timerSeconds: 90 },
    ],
  },
  Moka: {
    defaultRatio: 10,
    defaultGrindSize: "Fino",
    defaultTemperature: 100,
    steps: [
      { instruction: "Adicione água quente na base até a válvula", timerSeconds: 0 },
      { instruction: "Preencha o funil com café", timerSeconds: 15 },
      { instruction: "Monte e leve ao fogo médio", timerSeconds: 10 },
      { instruction: "Aguarde a extração completa", timerSeconds: 180 },
      { instruction: "Retire do fogo quando começar a borbulhar", timerSeconds: 10 },
    ],
  },
  "Cold Brew": {
    defaultRatio: 8,
    defaultGrindSize: "Extra grosso",
    defaultTemperature: 20,
    steps: [
      { instruction: "Adicione café moído grosso ao recipiente", timerSeconds: 0 },
      { instruction: "Despeje água filtrada fria", timerSeconds: 15 },
      { instruction: "Mexa para combinar", timerSeconds: 10 },
      { instruction: "Cubra e leve à geladeira por 12-24h", timerSeconds: 0 },
      { instruction: "Filtre e sirva com gelo", timerSeconds: 0 },
    ],
  },
  Sifão: {
    defaultRatio: 15,
    defaultGrindSize: "Médio",
    defaultTemperature: 94,
    steps: [
      { instruction: "Adicione água na câmara inferior", timerSeconds: 0 },
      { instruction: "Acenda a chama e aguarde subir", timerSeconds: 90 },
      { instruction: "Adicione café na câmara superior e mexa", timerSeconds: 15 },
      { instruction: "Aguarde a infusão", timerSeconds: 60 },
      { instruction: "Apague a chama e aguarde descer", timerSeconds: 45 },
    ],
  },
}

export default function NewRecipePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const editId = searchParams.get("edit")

  const [name, setName] = useState("")
  const [methodType, setMethodType] = useState(METHOD_OPTIONS[0])
  const [coffeeAmount, setCoffeeAmount] = useState(15)
  const [waterAmount, setWaterAmount] = useState(225)
  const [grindSize, setGrindSize] = useState("Médio")
  const [temperature, setTemperature] = useState(93)
  const [steps, setSteps] = useState<Step[]>([
    { instruction: "", timerSeconds: 0 },
  ])
  const [saving, setSaving] = useState(false)

  // Load recipe for editing
  useEffect(() => {
    if (editId) {
      fetch(`/api/recipes/${editId}`)
        .then((res) => res.json())
        .then((recipe) => {
          setName(recipe.name)
          setMethodType(recipe.methodType)
          setCoffeeAmount(recipe.coffeeAmount)
          setWaterAmount(recipe.waterAmount)
          setGrindSize(recipe.grindSize)
          setTemperature(recipe.temperature)
          setSteps(recipe.steps ?? [{ instruction: "", timerSeconds: 0 }])
        })
        .catch(() => toast.error("Erro ao carregar receita"))
    }
  }, [editId])

  // Auto-fill defaults when method changes
  function handleMethodChange(method: string) {
    setMethodType(method)
    const defaults = METHOD_DEFAULTS[method]
    if (defaults && !editId) {
      setGrindSize(defaults.defaultGrindSize ?? "Médio")
      setTemperature(defaults.defaultTemperature ?? 93)
      const ratio = defaults.defaultRatio ?? 15
      setWaterAmount(Math.round(coffeeAmount * ratio))
      if (defaults.steps) {
        setSteps(defaults.steps)
      }
    }
  }

  function updateStep(index: number, field: keyof Step, value: string | number) {
    setSteps((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    )
  }

  function addStep() {
    setSteps((prev) => [...prev, { instruction: "", timerSeconds: 0 }])
  }

  function removeStep(index: number) {
    setSteps((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)

    const totalTime = steps.reduce((sum, s) => sum + s.timerSeconds, 0)
    const body = {
      name,
      methodType,
      coffeeAmount,
      waterAmount,
      grindSize,
      temperature,
      totalTime,
      steps,
    }

    try {
      const url = editId ? `/api/recipes/${editId}` : "/api/recipes"
      const method = editId ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error()

      toast.success(editId ? "Receita atualizada!" : "Receita criada!")
      router.push("/recipes")
    } catch {
      toast.error("Erro ao salvar receita")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/recipes">
          <Button variant="ghost" size="icon-sm">
            <ArrowLeft className="size-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {editId ? "Editar Receita" : "Nova Receita"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {editId
              ? "Modifique sua receita de café"
              : "Crie uma nova receita personalizada"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Informações básicas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome da receita</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Meu V60 favorito"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="method">Método de preparo</Label>
              <select
                id="method"
                value={methodType}
                onChange={(e) => handleMethodChange(e.target.value)}
                className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {METHOD_OPTIONS.map((m) => (
                  <option key={m} value={m} className="bg-card text-card-foreground">
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Amounts */}
        <Card>
          <CardHeader>
            <CardTitle>Quantidades</CardTitle>
            <CardDescription>
              Proporção atual: 1:
              {coffeeAmount > 0
                ? Math.round(waterAmount / coffeeAmount)
                : "--"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="coffee">Café (g)</Label>
                <Input
                  id="coffee"
                  type="number"
                  min={1}
                  step={0.5}
                  value={coffeeAmount}
                  onChange={(e) => setCoffeeAmount(Number(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="water">Água (ml)</Label>
                <Input
                  id="water"
                  type="number"
                  min={1}
                  step={1}
                  value={waterAmount}
                  onChange={(e) => setWaterAmount(Number(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="grind">Granulometria</Label>
                <Input
                  id="grind"
                  value={grindSize}
                  onChange={(e) => setGrindSize(e.target.value)}
                  placeholder="Ex: Médio"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="temp">Temperatura (°C)</Label>
                <Input
                  id="temp"
                  type="number"
                  min={0}
                  max={100}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Steps */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Etapas do preparo</CardTitle>
              <CardDescription>
                Tempo total:{" "}
                {Math.floor(
                  steps.reduce((s, st) => s + st.timerSeconds, 0) / 60
                )}
                :
                {(steps.reduce((s, st) => s + st.timerSeconds, 0) % 60)
                  .toString()
                  .padStart(2, "0")}
              </CardDescription>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addStep}>
              <Plus className="size-3" data-icon="inline-start" />
              Etapa
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex gap-3 rounded-lg border border-border bg-muted/30 p-3"
              >
                <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <div className="flex-1 space-y-2">
                  <Textarea
                    value={step.instruction}
                    onChange={(e) =>
                      updateStep(i, "instruction", e.target.value)
                    }
                    placeholder="Descreva esta etapa..."
                    className="min-h-[60px] resize-none"
                  />
                  <div className="flex items-center gap-2">
                    <Clock className="size-3.5 text-muted-foreground" />
                    <Input
                      type="number"
                      min={0}
                      value={step.timerSeconds}
                      onChange={(e) =>
                        updateStep(i, "timerSeconds", Number(e.target.value))
                      }
                      className="w-24"
                      placeholder="Segundos"
                    />
                    <span className="text-xs text-muted-foreground">
                      segundos
                    </span>
                  </div>
                </div>
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(i)}
                    className="self-start rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" disabled={saving} className="flex-1">
            <Save className="size-4" data-icon="inline-start" />
            {saving ? "Salvando..." : editId ? "Atualizar Receita" : "Salvar Receita"}
          </Button>
          <Link href="/recipes">
            <Button type="button" variant="outline" size="lg">
              Cancelar
            </Button>
          </Link>
        </div>
      </form>
    </div>
  )
}
