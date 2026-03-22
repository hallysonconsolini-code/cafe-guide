"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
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
import { Coffee, Loader2 } from "lucide-react"
import { toast } from "sonner"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setLoading(true)

    try {
      const result = await signIn("credentials", {
        email,
        callbackUrl: "/dashboard",
        redirect: false,
      })

      if (result?.error) {
        toast.error("Email não encontrado. Verifique e tente novamente.")
      } else if (result?.ok) {
        window.location.href = "/dashboard"
      }
    } catch {
      toast.error("Erro inesperado. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Branding */}
        <div className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/15">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="size-10"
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
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            Café Guide
          </h1>
          <p className="mt-2 text-muted-foreground">
            Seu companheiro para o café perfeito
          </p>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Bem-vindo de volta</CardTitle>
            <CardDescription>
              Entre com seu email para acessar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      data-icon="inline-start"
                    />
                    Entrando...
                  </>
                ) : (
                  <>
                    <Coffee className="size-4" data-icon="inline-start" />
                    Entrar
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          Ao entrar, você concorda com nossos Termos de Uso e Política de Privacidade.
        </p>
      </div>
    </div>
  )
}
