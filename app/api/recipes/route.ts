import { NextResponse } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

const MAX_FREE_RECIPES = 5

const createRecipeSchema = z.object({
  methodType: z.string().min(1),
  name: z.string().min(1).max(100),
  coffeeAmount: z.number().positive(),
  waterAmount: z.number().positive(),
  grindSize: z.string().min(1),
  temperature: z.number().positive(),
  totalTime: z.number().int().positive(),
  steps: z.array(z.any()),
  isFavorite: z.boolean().optional().default(false),
})

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const recipes = await db.recipe.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(recipes)
  } catch (error) {
    console.error("Error fetching recipes:", error)
    return NextResponse.json(
      { error: "Failed to fetch recipes" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const parsed = createRecipeSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid data", issues: parsed.error.issues },
        { status: 400 }
      )
    }

    // Check plan limits for FREE/TRIAL users
    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { plan: true, trialEndsAt: true },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const isTrialExpired =
      user.plan === "TRIAL" &&
      user.trialEndsAt &&
      new Date() > user.trialEndsAt

    if (user.plan === "FREE" || isTrialExpired) {
      const recipeCount = await db.recipe.count({
        where: { userId: session.user.id },
      })

      if (recipeCount >= MAX_FREE_RECIPES) {
        return NextResponse.json(
          {
            error: "Recipe limit reached",
            message: `Free plan allows up to ${MAX_FREE_RECIPES} recipes. Upgrade to PRO for unlimited recipes.`,
          },
          { status: 403 }
        )
      }
    }

    const recipe = await db.recipe.create({
      data: {
        ...parsed.data,
        userId: session.user.id,
      },
    })

    return NextResponse.json(recipe, { status: 201 })
  } catch (error) {
    console.error("Error creating recipe:", error)
    return NextResponse.json(
      { error: "Failed to create recipe" },
      { status: 500 }
    )
  }
}
