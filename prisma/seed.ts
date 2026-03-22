import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Create test user
  const user = await prisma.user.upsert({
    where: { email: "teste@teste.com" },
    update: {},
    create: {
      email: "teste@teste.com",
      name: "Usuário Teste",
      emailVerified: new Date(),
      plan: "PRO",
      trialEndsAt: null,
    },
  })

  console.log("✅ Usuário teste criado:", user.email)

  // Default recipes
  const recipes = [
    {
      name: "V60 Clássico",
      methodType: "Coado",
      coffeeAmount: 15,
      waterAmount: 225,
      grindSize: "Médio",
      temperature: 93,
      totalTime: 225,
      isFavorite: true,
      steps: [
        { instruction: "Aqueça a água a 93°C", timerSeconds: 0 },
        { instruction: "Molhe o filtro e descarte a água", timerSeconds: 15 },
        { instruction: "Adicione 15g de café e faça a pré-infusão com 30ml de água", timerSeconds: 30 },
        { instruction: "Despeje a água restante em movimentos circulares, em 3 etapas", timerSeconds: 120 },
        { instruction: "Aguarde a extração finalizar e sirva", timerSeconds: 60 },
      ],
    },
    {
      name: "Prensa Francesa Encorpada",
      methodType: "Prensa Francesa",
      coffeeAmount: 20,
      waterAmount: 300,
      grindSize: "Grosso",
      temperature: 95,
      totalTime: 285,
      isFavorite: false,
      steps: [
        { instruction: "Aqueça a água a 95°C", timerSeconds: 0 },
        { instruction: "Adicione 20g de café moído grosso na prensa", timerSeconds: 10 },
        { instruction: "Despeje 300ml de água e mexa suavemente", timerSeconds: 15 },
        { instruction: "Coloque a tampa sem pressionar e aguarde a infusão", timerSeconds: 240 },
        { instruction: "Pressione o êmbolo lentamente e sirva", timerSeconds: 20 },
      ],
    },
    {
      name: "Espresso Tradicional",
      methodType: "Espresso",
      coffeeAmount: 18,
      waterAmount: 36,
      grindSize: "Extra fino",
      temperature: 92,
      totalTime: 43,
      isFavorite: true,
      steps: [
        { instruction: "Moa 18g de café na finura extra fina", timerSeconds: 0 },
        { instruction: "Dose e distribua uniformemente no portafiltro", timerSeconds: 10 },
        { instruction: "Tampe com pressão uniforme (~15kg)", timerSeconds: 5 },
        { instruction: "Extraia até obter 36ml (relação 1:2)", timerSeconds: 28 },
      ],
    },
    {
      name: "Aeropress Invertido",
      methodType: "Aeropress",
      coffeeAmount: 15,
      waterAmount: 200,
      grindSize: "Médio-fino",
      temperature: 85,
      totalTime: 115,
      isFavorite: false,
      steps: [
        { instruction: "Aqueça a água a 85°C", timerSeconds: 0 },
        { instruction: "Monte o Aeropress invertido e adicione 15g de café", timerSeconds: 15 },
        { instruction: "Despeje 200ml de água e mexa 3 vezes", timerSeconds: 10 },
        { instruction: "Aguarde a infusão com a tampa colocada", timerSeconds: 60 },
        { instruction: "Inverta sobre a xícara e pressione lentamente", timerSeconds: 30 },
      ],
    },
    {
      name: "Chemex para Dois",
      methodType: "Chemex",
      coffeeAmount: 30,
      waterAmount: 480,
      grindSize: "Médio-grosso",
      temperature: 94,
      totalTime: 270,
      isFavorite: false,
      steps: [
        { instruction: "Coloque o filtro Chemex e molhe com água quente", timerSeconds: 15 },
        { instruction: "Adicione 30g de café e faça pré-infusão com 60ml", timerSeconds: 45 },
        { instruction: "Despeje água restante em círculos lentos, em pulsos", timerSeconds: 120 },
        { instruction: "Aguarde drenar completamente e sirva", timerSeconds: 90 },
      ],
    },
    {
      name: "Moka Italiana",
      methodType: "Moka",
      coffeeAmount: 18,
      waterAmount: 180,
      grindSize: "Fino",
      temperature: 100,
      totalTime: 215,
      isFavorite: true,
      steps: [
        { instruction: "Adicione água quente na base até a válvula de segurança", timerSeconds: 0 },
        { instruction: "Preencha o funil com 18g de café sem compactar", timerSeconds: 15 },
        { instruction: "Monte a cafeteira e leve ao fogo médio-baixo", timerSeconds: 10 },
        { instruction: "Aguarde a extração — o café começará a subir", timerSeconds: 180 },
        { instruction: "Retire do fogo quando começar a borbulhar e sirva", timerSeconds: 10 },
      ],
    },
  ]

  for (const recipe of recipes) {
    await prisma.recipe.create({
      data: {
        userId: user.id,
        name: recipe.name,
        methodType: recipe.methodType,
        coffeeAmount: recipe.coffeeAmount,
        waterAmount: recipe.waterAmount,
        grindSize: recipe.grindSize,
        temperature: recipe.temperature,
        totalTime: recipe.totalTime,
        isFavorite: recipe.isFavorite,
        steps: recipe.steps,
      },
    })
    console.log(`  ☕ Receita criada: ${recipe.name}`)
  }

  console.log(`\n✅ ${recipes.length} receitas padrão criadas!`)
}

main()
  .catch((e) => {
    console.error("❌ Erro ao criar seed:", e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
