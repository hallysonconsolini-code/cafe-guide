import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { CoffeeHero } from "@/components/illustrations/coffee-hero";
import { CoffeeMethodCoado } from "@/components/illustrations/coffee-method-coado";
import { CoffeeMethodEspresso } from "@/components/illustrations/coffee-method-espresso";
import { CoffeeMethodFrenchPress } from "@/components/illustrations/coffee-method-french-press";
import { CoffeeMethodAeropress } from "@/components/illustrations/coffee-method-aeropress";
import { CoffeeMethodMoka } from "@/components/illustrations/coffee-method-moka";
import { CoffeeBeans } from "@/components/illustrations/coffee-beans";
import { CoffeeTimer } from "@/components/illustrations/coffee-timer";

function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-8">
      <CoffeeBeans className="w-48 opacity-40 md:w-72" />
    </div>
  );
}

function NavBar() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-[#6F4E37]/20 bg-[#1A1410]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="size-8"
          >
            <path
              d="M6 24 C6 24 7 12 8 10 C9 8 12 7 14 7 L18 7 C20 7 23 8 24 10 C25 12 26 24 26 24"
              stroke="#D4A574"
              strokeWidth="2"
              strokeLinecap="round"
              fill="#6F4E37"
              fillOpacity="0.2"
            />
            <ellipse cx="16" cy="24" rx="11" ry="3" stroke="#D4A574" strokeWidth="1.5" fill="none" />
            <path d="M26 14 C29 15 30 19 28 22 C27 23 26 23 26 22" stroke="#D4A574" strokeWidth="1.5" fill="none" />
            <path d="M14 5 C13 2 15 0 14 -2" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
            <path d="M18 5 C19 2 17 0 18 -2" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" strokeLinecap="round" />
          </svg>
          <span className="text-lg font-bold text-[#F5F0EB]">
            Cafe Guide
          </span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <a href="#features" className="text-sm text-[#F5F0EB]/70 transition-colors hover:text-[#D4A574]">
            Recursos
          </a>
          <a href="#methods" className="text-sm text-[#F5F0EB]/70 transition-colors hover:text-[#D4A574]">
            Metodos
          </a>
          <a href="#how-it-works" className="text-sm text-[#F5F0EB]/70 transition-colors hover:text-[#D4A574]">
            Como funciona
          </a>
          <a href="#pricing" className="text-sm text-[#F5F0EB]/70 transition-colors hover:text-[#D4A574]">
            Precos
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-[#F5F0EB]/80 hover:text-[#D4A574]">
              Entrar
            </Button>
          </Link>
          <Link href="/login">
            <Button className="bg-[#6F4E37] text-[#F5F0EB] hover:bg-[#6F4E37]/80">
              Comecar
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#1A1410] text-[#F5F0EB]" style={{ scrollBehavior: "smooth" }}>
      <NavBar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20">
        {/* Background decorative beans */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg viewBox="0 0 40 40" fill="none" className="absolute top-20 left-[5%] size-8 opacity-15 md:size-12">
            <g transform="translate(20,20) rotate(-20)"><ellipse rx="12" ry="8" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" /><path d="M0-8C-2-3-2 3 0 8" stroke="#D4A574" strokeWidth="1.5" fill="none" /></g>
          </svg>
          <svg viewBox="0 0 40 40" fill="none" className="absolute top-40 right-[8%] size-6 opacity-10 md:size-10">
            <g transform="translate(20,20) rotate(25)"><ellipse rx="12" ry="8" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" /><path d="M0-8C-2-3-2 3 0 8" stroke="#D4A574" strokeWidth="1.5" fill="none" /></g>
          </svg>
          <svg viewBox="0 0 40 40" fill="none" className="absolute bottom-20 left-[15%] size-6 opacity-10">
            <g transform="translate(20,20) rotate(40)"><ellipse rx="12" ry="8" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" /><path d="M0-8C-2-3-2 3 0 8" stroke="#D4A574" strokeWidth="1.5" fill="none" /></g>
          </svg>
          <svg viewBox="0 0 40 40" fill="none" className="absolute right-[20%] bottom-32 size-7 opacity-10">
            <g transform="translate(20,20) rotate(-35)"><ellipse rx="12" ry="8" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" /><path d="M0-8C-2-3-2 3 0 8" stroke="#D4A574" strokeWidth="1.5" fill="none" /></g>
          </svg>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 md:flex-row md:gap-12 md:px-8">
          {/* Left: Text */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <span className="mb-4 inline-block rounded-full border border-[#D4A574]/30 bg-[#D4A574]/10 px-4 py-1.5 text-xs font-medium tracking-wide text-[#D4A574]">
              Seu barista pessoal de bolso
            </span>
            <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl">
              Faca o cafe perfeito{" "}
              <span className="text-[#D4A574]">toda vez</span>, mesmo sem
              experiencia
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-[#F5F0EB]/70 md:text-xl">
              Receitas guiadas passo a passo para cafe coado, espresso, prensa
              francesa e mais. Simples, rapido e direto ao ponto.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/login">
                <Button
                  size="lg"
                  className="h-12 px-8 text-base bg-[#D4A574] font-semibold text-[#1A1410] hover:bg-[#D4A574]/90"
                >
                  Comecar gratis
                </Button>
              </Link>
              <a href="#methods">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base border-[#6F4E37] text-[#D4A574] hover:bg-[#6F4E37]/20"
                >
                  Ver metodos
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Hero Illustration */}
          <div className="flex flex-1 items-center justify-center">
            <CoffeeHero className="w-72 md:w-96 lg:w-[28rem]" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== FEATURES SECTION ===== */}
      <section id="features" className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">
              Tudo que voce <span className="text-[#D4A574]">precisa</span>
            </h2>
            <p className="mx-auto max-w-md text-[#F5F0EB]/60">
              Ferramentas simples e poderosas para transformar seu cafe do dia a dia
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410] transition-all hover:border-[#D4A574]/40 hover:shadow-lg hover:shadow-[#D4A574]/5">
              <CardHeader>
                <div className="mb-2 flex justify-center">
                  <CoffeeMethodCoado className="h-28 w-28" />
                </div>
                <CardTitle className="text-center text-[#F5F0EB]">
                  Receitas guiadas por metodo
                </CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">
                  Passo a passo detalhado para cada metodo de preparo, do iniciante ao avancado.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2 */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410] transition-all hover:border-[#D4A574]/40 hover:shadow-lg hover:shadow-[#D4A574]/5">
              <CardHeader>
                <div className="mb-2 flex justify-center">
                  <svg viewBox="0 0 120 120" fill="none" className="h-28 w-28">
                    {/* Scale/calculator illustration */}
                    <rect x="25" y="45" width="70" height="50" rx="6" stroke="#D4A574" strokeWidth="2.5" fill="#6F4E37" fillOpacity="0.12" />
                    <rect x="30" y="50" width="60" height="20" rx="3" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.1" />
                    {/* Display text */}
                    <text x="42" y="64" fill="#D4A574" fillOpacity="0.6" fontSize="10" fontFamily="monospace">1:15</text>
                    {/* Coffee and water icons */}
                    <g transform="translate(38, 80)">
                      <ellipse rx="5" ry="3.5" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.2" />
                      <path d="M0-3.5C-1-1-1 1 0 3.5" stroke="#D4A574" strokeWidth="1" fill="none" />
                    </g>
                    <text x="48" y="84" fill="#D4A574" fillOpacity="0.5" fontSize="8">:</text>
                    {/* Water drop */}
                    <path d="M60 78 C60 75 63 72 63 78 C63 82 60 82 60 78Z" stroke="#D4A574" strokeWidth="1.5" fill="#D4A574" fillOpacity="0.2" />
                    {/* Balance beam */}
                    <line x1="35" y1="38" x2="85" y2="38" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" />
                    <polygon points="60,38 55,45 65,45" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.15" />
                    {/* Left pan */}
                    <path d="M35 38 C30 36 25 38 28 42" stroke="#D4A574" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                    {/* Right pan */}
                    <path d="M85 38 C90 36 95 38 92 42" stroke="#D4A574" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  </svg>
                </div>
                <CardTitle className="text-center text-[#F5F0EB]">
                  Calculadora inteligente de proporcoes
                </CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">
                  Ajuste a quantidade de cafe e agua automaticamente para qualquer numero de xicaras.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410] transition-all hover:border-[#D4A574]/40 hover:shadow-lg hover:shadow-[#D4A574]/5">
              <CardHeader>
                <div className="mb-2 flex justify-center">
                  <CoffeeTimer className="h-28 w-28" />
                </div>
                <CardTitle className="text-center text-[#F5F0EB]">
                  Timer integrado em cada etapa
                </CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">
                  Cronometro sincronizado com cada passo da receita. Nunca mais perca o tempo certo.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4 */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410] transition-all hover:border-[#D4A574]/40 hover:shadow-lg hover:shadow-[#D4A574]/5">
              <CardHeader>
                <div className="mb-2 flex justify-center">
                  <svg viewBox="0 0 120 120" fill="none" className="h-28 w-28">
                    {/* Heart/bookmark illustration */}
                    <path
                      d="M60 90 C40 75 20 60 20 42 C20 28 30 20 42 20 C50 20 56 24 60 30 C64 24 70 20 78 20 C90 20 100 28 100 42 C100 60 80 75 60 90Z"
                      stroke="#D4A574"
                      strokeWidth="2.5"
                      fill="#6F4E37"
                      fillOpacity="0.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Coffee cup inside heart */}
                    <path d="M50 55 C50 52 53 50 56 50 L64 50 C67 50 70 52 70 55 L68 65 L52 65Z" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.2" />
                    <path d="M70 53 C74 54 75 58 73 61 C72 62 70 62 70 61" stroke="#D4A574" strokeWidth="1.5" fill="none" />
                    {/* Steam from cup */}
                    <path d="M57 48 C56 44 58 42 57 39" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" strokeLinecap="round" fill="none" />
                    <path d="M63 48 C64 44 62 42 63 39" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.35" strokeLinecap="round" fill="none" />
                    {/* Stars */}
                    <g transform="translate(35, 45)" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3">
                      <line x1="0" y1="-3" x2="0" y2="3" /><line x1="-3" y1="0" x2="3" y2="0" />
                    </g>
                    <g transform="translate(85, 50)" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.25">
                      <line x1="0" y1="-2" x2="0" y2="2" /><line x1="-2" y1="0" x2="2" y2="0" />
                    </g>
                  </svg>
                </div>
                <CardTitle className="text-center text-[#F5F0EB]">
                  Historico e favoritos
                </CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">
                  Salve suas receitas favoritas e acompanhe seu historico de preparo.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 5 */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410] transition-all hover:border-[#D4A574]/40 hover:shadow-lg hover:shadow-[#D4A574]/5">
              <CardHeader>
                <div className="mb-2 flex justify-center">
                  <svg viewBox="0 0 120 120" fill="none" className="h-28 w-28">
                    {/* Wifi-off with coffee */}
                    {/* Phone outline */}
                    <rect x="35" y="20" width="50" height="85" rx="8" stroke="#D4A574" strokeWidth="2.5" fill="#6F4E37" fillOpacity="0.1" />
                    <line x1="35" y1="32" x2="85" y2="32" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" />
                    <line x1="35" y1="92" x2="85" y2="92" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" />
                    {/* Home button */}
                    <circle cx="60" cy="98" r="3" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />
                    {/* Wifi icon on screen - crossed out */}
                    <path d="M45 52 C50 46 55 44 60 44 C65 44 70 46 75 52" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="none" />
                    <path d="M50 58 C53 54 56 52 60 52 C64 52 67 54 70 58" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="none" />
                    <path d="M55 64 C57 62 58 61 60 61 C62 61 63 62 65 64" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="none" />
                    <circle cx="60" cy="68" r="2" fill="#D4A574" />
                    {/* Slash through wifi */}
                    <line x1="42" y1="70" x2="78" y2="42" stroke="#D4A574" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Coffee cup at bottom of screen */}
                    <path d="M52 78 L53 85 L67 85 L68 78Z" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.15" />
                    <path d="M56 76 C56 74 58 73 57 71" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" fill="none" />
                    <path d="M63 76 C63 74 61 73 62 71" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.25" strokeLinecap="round" fill="none" />
                    {/* Checkmark */}
                    <path d="M18 60 L24 66 L34 52" stroke="#D4A574" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <CardTitle className="text-center text-[#F5F0EB]">
                  Modo offline completo
                </CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">
                  Use todas as funcionalidades mesmo sem conexao com a internet. Perfeito para qualquer lugar.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== METHODS SECTION ===== */}
      <section id="methods" className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">
              Escolha seu <span className="text-[#D4A574]">metodo</span>
            </h2>
            <p className="mx-auto max-w-md text-[#F5F0EB]/60">
              Do classico coado ao sofisticado espresso, encontre a receita perfeita para voce
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {[
              {
                name: "Coado",
                desc: "Limpo e equilibrado, ideal para sentir as nuances do grao",
                illustration: <CoffeeMethodCoado className="h-32 w-32" />,
              },
              {
                name: "Espresso",
                desc: "Concentrado e intenso, a base de muitas bebidas classicas",
                illustration: <CoffeeMethodEspresso className="h-32 w-32" />,
              },
              {
                name: "Prensa Francesa",
                desc: "Corpo rico e encorpado, com oleos naturais preservados",
                illustration: <CoffeeMethodFrenchPress className="h-32 w-32" />,
              },
              {
                name: "Aeropress",
                desc: "Versatil e pratico, permite experimentacao criativa",
                illustration: <CoffeeMethodAeropress className="h-32 w-32" />,
              },
              {
                name: "Moka",
                desc: "Forte e aromatico, o espresso italiano de fogao",
                illustration: <CoffeeMethodMoka className="h-32 w-32" />,
              },
            ].map((method) => (
              <div
                key={method.name}
                className="group flex cursor-pointer flex-col items-center rounded-2xl border border-[#6F4E37]/25 bg-[#6F4E37]/5 p-4 transition-all hover:border-[#D4A574]/50 hover:bg-[#6F4E37]/10 hover:shadow-lg hover:shadow-[#D4A574]/5 md:p-6"
              >
                <div className="mb-3 transition-transform group-hover:scale-105">
                  {method.illustration}
                </div>
                <h3 className="mb-1 text-base font-semibold text-[#F5F0EB] md:text-lg">
                  {method.name}
                </h3>
                <p className="text-center text-xs text-[#F5F0EB]/50 md:text-sm">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== HOW IT WORKS SECTION ===== */}
      <section id="how-it-works" className="py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">
              Como <span className="text-[#D4A574]">funciona</span>
            </h2>
            <p className="mx-auto max-w-md text-[#F5F0EB]/60">
              Tres passos simples para o cafe perfeito
            </p>
          </div>

          <div className="relative flex flex-col items-center gap-12 md:flex-row md:items-start md:justify-between md:gap-0">
            {/* Dotted connecting line (desktop only) */}
            <div className="pointer-events-none absolute top-24 right-[15%] left-[15%] hidden md:block">
              <svg className="h-1 w-full" viewBox="0 0 600 2" fill="none" preserveAspectRatio="none">
                <line x1="0" y1="1" x2="600" y2="1" stroke="#D4A574" strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.3" />
              </svg>
            </div>
            {/* Vertical dotted line (mobile only) */}
            <div className="pointer-events-none absolute top-0 left-1/2 h-full -translate-x-1/2 md:hidden">
              <svg className="h-full w-1" viewBox="0 0 2 600" fill="none" preserveAspectRatio="none">
                <line x1="1" y1="0" x2="1" y2="600" stroke="#D4A574" strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.15" />
              </svg>
            </div>

            {/* Step 1 */}
            <div className="relative z-10 flex flex-1 flex-col items-center text-center">
              <div className="mb-4 flex size-12 items-center justify-center rounded-full border-2 border-[#D4A574] bg-[#1A1410] text-lg font-bold text-[#D4A574]">
                1
              </div>
              <div className="mb-3 rounded-2xl border border-[#6F4E37]/20 bg-[#6F4E37]/5 p-4">
                <CoffeeMethodCoado className="h-24 w-24" />
              </div>
              <h3 className="mb-1 text-lg font-semibold">Escolha o metodo</h3>
              <p className="max-w-48 text-sm text-[#F5F0EB]/50">
                Selecione entre coado, espresso, french press e mais
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-1 flex-col items-center text-center">
              <div className="mb-4 flex size-12 items-center justify-center rounded-full border-2 border-[#D4A574] bg-[#1A1410] text-lg font-bold text-[#D4A574]">
                2
              </div>
              <div className="mb-3 rounded-2xl border border-[#6F4E37]/20 bg-[#6F4E37]/5 p-4">
                <svg viewBox="0 0 120 120" fill="none" className="h-24 w-24">
                  {/* Sliders illustration */}
                  <line x1="25" y1="35" x2="95" y2="35" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
                  <circle cx="60" cy="35" r="6" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.3" />
                  <line x1="25" y1="60" x2="95" y2="60" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
                  <circle cx="75" cy="60" r="6" stroke="#D4A574" strokeWidth="2" fill="#D4A574" fillOpacity="0.3" />
                  <line x1="25" y1="85" x2="95" y2="85" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
                  <circle cx="45" cy="85" r="6" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.3" />
                  {/* Labels */}
                  <text x="20" y="25" fill="#D4A574" fillOpacity="0.4" fontSize="7">cafe</text>
                  <text x="20" y="50" fill="#D4A574" fillOpacity="0.4" fontSize="7">agua</text>
                  <text x="20" y="75" fill="#D4A574" fillOpacity="0.4" fontSize="7">temp</text>
                </svg>
              </div>
              <h3 className="mb-1 text-lg font-semibold">Ajuste a receita</h3>
              <p className="max-w-48 text-sm text-[#F5F0EB]/50">
                Defina quantidade de cafe, agua e temperatura ideal
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-1 flex-col items-center text-center">
              <div className="mb-4 flex size-12 items-center justify-center rounded-full border-2 border-[#D4A574] bg-[#1A1410] text-lg font-bold text-[#D4A574]">
                3
              </div>
              <div className="mb-3 rounded-2xl border border-[#6F4E37]/20 bg-[#6F4E37]/5 p-4">
                <CoffeeTimer className="h-24 w-24" />
              </div>
              <h3 className="mb-1 text-lg font-semibold">Siga o timer</h3>
              <p className="max-w-48 text-sm text-[#F5F0EB]/50">
                Acompanhe cada etapa com nosso cronometro integrado
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== PRICING SECTION ===== */}
      <section id="pricing" className="py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">
              Planos para cada <span className="text-[#D4A574]">cafeinado</span>
            </h2>
            <p className="mx-auto max-w-md text-[#F5F0EB]/60">
              Comece gratis e faca upgrade quando quiser
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* FREE Plan */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410]">
              <CardHeader>
                <CardTitle className="text-center text-xl text-[#F5F0EB]">Gratis</CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">Para comecar</CardDescription>
                <div className="py-4 text-center">
                  <span className="text-4xl font-bold text-[#F5F0EB]">R$0</span>
                  <span className="text-[#F5F0EB]/40">/mes</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 text-sm text-[#F5F0EB]/70">
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    2 metodos de preparo
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Calculadora basica
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Timer integrado
                  </li>
                  <li className="flex items-start gap-2 opacity-40">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 4L12 12M12 4L4 12" stroke="#F5F0EB" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Historico limitado
                  </li>
                  <li className="flex items-start gap-2 opacity-40">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 4L12 12M12 4L4 12" stroke="#F5F0EB" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Sem modo offline
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="border-t-[#6F4E37]/20 bg-transparent">
                <Link href="/login" className="w-full">
                  <Button variant="outline" className="w-full border-[#6F4E37] text-[#D4A574] hover:bg-[#6F4E37]/20">
                    Comecar gratis
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* TRIAL Plan */}
            <Card className="relative border-[#D4A574]/50 bg-[#1A1410] shadow-lg shadow-[#D4A574]/10">
              <div className="absolute -top-3 right-4 left-4 flex justify-center">
                <span className="rounded-full bg-[#D4A574] px-4 py-1 text-xs font-semibold text-[#1A1410]">
                  Recomendado
                </span>
              </div>
              <CardHeader>
                <CardTitle className="text-center text-xl text-[#F5F0EB]">Trial</CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">14 dias gratis</CardDescription>
                <div className="py-4 text-center">
                  <span className="text-4xl font-bold text-[#D4A574]">R$0</span>
                  <span className="text-[#F5F0EB]/40">/14 dias</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 text-sm text-[#F5F0EB]/70">
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Todos os metodos
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Calculadora avancada
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Timer com notificacoes
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Historico completo
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Modo offline
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="border-t-[#6F4E37]/20 bg-transparent">
                <Link href="/login" className="w-full">
                  <Button className="w-full bg-[#D4A574] font-semibold text-[#1A1410] hover:bg-[#D4A574]/90">
                    Experimentar gratis
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* PRO Plan */}
            <Card className="border-[#6F4E37]/30 bg-[#1A1410]">
              <CardHeader>
                <CardTitle className="text-center text-xl text-[#F5F0EB]">Pro</CardTitle>
                <CardDescription className="text-center text-[#F5F0EB]/50">Para entusiastas</CardDescription>
                <div className="py-4 text-center">
                  <span className="text-4xl font-bold text-[#F5F0EB]">R$9,90</span>
                  <span className="text-[#F5F0EB]/40">/mes</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 text-sm text-[#F5F0EB]/70">
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Tudo do Trial
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Receitas da comunidade
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Receitas personalizadas
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Estatisticas detalhadas
                  </li>
                  <li className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none">
                      <path d="M4 8L7 11L12 5" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Suporte prioritario
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="border-t-[#6F4E37]/20 bg-transparent">
                <Link href="/login" className="w-full">
                  <Button variant="outline" className="w-full border-[#6F4E37] text-[#D4A574] hover:bg-[#6F4E37]/20">
                    Assinar Pro
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-[#6F4E37]/20 py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
            {/* Logo & tagline */}
            <div className="flex flex-col items-center md:items-start">
              <Link href="/" className="mb-3 flex items-center gap-2">
                <svg viewBox="0 0 32 32" fill="none" className="size-7">
                  <path d="M6 24 C6 24 7 12 8 10 C9 8 12 7 14 7 L18 7 C20 7 23 8 24 10 C25 12 26 24 26 24" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="#6F4E37" fillOpacity="0.2" />
                  <ellipse cx="16" cy="24" rx="11" ry="3" stroke="#D4A574" strokeWidth="1.5" fill="none" />
                  <path d="M26 14 C29 15 30 19 28 22 C27 23 26 23 26 22" stroke="#D4A574" strokeWidth="1.5" fill="none" />
                </svg>
                <span className="text-lg font-bold text-[#F5F0EB]">Cafe Guide</span>
              </Link>
              <p className="text-sm text-[#F5F0EB]/40">
                Feito com &#9749; e amor
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-12">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#D4A574] uppercase">Produto</span>
                <a href="#features" className="text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A574]">Recursos</a>
                <a href="#methods" className="text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A574]">Metodos</a>
                <a href="#pricing" className="text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A574]">Precos</a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#D4A574] uppercase">Empresa</span>
                <a href="#" className="text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A574]">Sobre</a>
                <a href="#" className="text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A574]">Contato</a>
                <a href="#" className="text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A574]">Privacidade</a>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a href="#" className="flex size-10 items-center justify-center rounded-full border border-[#6F4E37]/30 text-[#F5F0EB]/40 transition-colors hover:border-[#D4A574]/40 hover:text-[#D4A574]" aria-label="Instagram">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" className="flex size-10 items-center justify-center rounded-full border border-[#6F4E37]/30 text-[#F5F0EB]/40 transition-colors hover:border-[#D4A574]/40 hover:text-[#D4A574]" aria-label="Twitter">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-1.2.7-2.4 1C18.5 3.8 17.2 3 16 3c-2.3 0-4.2 2-4.2 4.5 0 .3 0 .7.1 1C8 8.3 4.4 6.3 2 3.3c-.4.7-.6 1.5-.6 2.4 0 1.6.8 3 2 3.8-.7 0-1.4-.2-2-.6v.1c0 2.2 1.5 4 3.5 4.4-.4.1-.7.2-1.1.2-.3 0-.5 0-.8-.1.5 1.7 2 3 3.8 3C5.5 17.8 3.3 18.5 1 18.5c-.3 0-.7 0-1-.1C2.2 19.6 4.8 20.5 7.5 20.5c9.1 0 14-7.7 14-14.4v-.7C22.7 4.5 23 3.9 22 4z" />
                </svg>
              </a>
              <a href="#" className="flex size-10 items-center justify-center rounded-full border border-[#6F4E37]/30 text-[#F5F0EB]/40 transition-colors hover:border-[#D4A574]/40 hover:text-[#D4A574]" aria-label="GitHub">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-[#6F4E37]/15 pt-6 text-center">
            <p className="text-xs text-[#F5F0EB]/30">
              &copy; 2026 Cafe Guide. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
