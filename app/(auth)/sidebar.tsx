"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { useState } from "react"
import {
  Coffee,
  BookOpen,
  Timer,
  History,
  Settings,
  LogOut,
  Menu,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { daysLeftInTrial } from "@/lib/subscription"

interface SidebarUser {
  id: string
  name: string | null
  email: string | null
  image: string | null
  plan: "FREE" | "TRIAL" | "PRO"
  trialEndsAt: Date | null
}

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: Coffee },
  { href: "/recipes", label: "Receitas", icon: BookOpen },
  { href: "/methods", label: "Métodos", icon: Timer },
  { href: "/history", label: "Histórico", icon: History },
  { href: "/settings", label: "Configurações", icon: Settings },
]

function CoffeeLogo() {
  return (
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
      <rect x="4" y="28" width="20" height="2" rx="1" className="fill-muted" />
    </svg>
  )
}

function TrialBanner({ user }: { user: SidebarUser }) {
  if (user.plan !== "TRIAL") return null

  const days = daysLeftInTrial({
    plan: user.plan,
    trialEndsAt: user.trialEndsAt,
    stripeCurrentPeriodEnd: null,
  })

  return (
    <div className="mx-3 rounded-lg bg-accent/10 px-3 py-2.5 text-xs">
      <p className="font-medium text-accent">
        Trial gratuito
      </p>
      <p className="mt-0.5 text-muted-foreground">
        {days} {days === 1 ? "dia restante" : "dias restantes"}
      </p>
      <Link href="/settings/billing">
        <Button variant="default" size="xs" className="mt-2 w-full">
          Assinar PRO
        </Button>
      </Link>
    </div>
  )
}

function NavContent({ user }: { user: SidebarUser }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5">
        <CoffeeLogo />
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Café Guide
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        {navLinks.map((link) => {
          const isActive = pathname.startsWith(link.href)
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/15 text-accent"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* Trial Banner */}
      <TrialBanner user={user} />

      {/* User & Logout */}
      <div className="border-t border-border px-3 py-4">
        <div className="flex items-center gap-3 px-3">
          {user.image ? (
            <img
              src={user.image}
              alt=""
              className="size-8 rounded-full ring-1 ring-border"
            />
          ) : (
            <div className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {(user.name?.[0] ?? user.email?.[0] ?? "U").toUpperCase()}
            </div>
          )}
          <div className="flex-1 truncate">
            <p className="truncate text-sm font-medium text-foreground">
              {user.name ?? "Usuário"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Sair"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function AuthSidebar({ user }: { user: SidebarUser }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:block">
        <NavContent user={user} />
      </aside>

      {/* Mobile Header + Sheet */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-card px-4 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger>
            <Button variant="ghost" size="icon-sm">
              <Menu className="size-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 bg-card p-0">
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <NavContent user={user} />
          </SheetContent>
        </Sheet>
        <CoffeeLogo />
        <span className="font-semibold text-foreground">Café Guide</span>
      </div>

      {/* Spacer for mobile header */}
      <div className="h-14 lg:hidden" />
    </>
  )
}
