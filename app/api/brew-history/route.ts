import { NextResponse } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

const createBrewHistorySchema = z.object({
  recipeId: z.string().min(1),
  rating: z.number().int().min(1).max(5).optional().nullable(),
  notes: z.string().max(500).optional().nullable(),
  brewedAt: z.coerce.date().optional(),
})

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const brewHistory = await db.brewHistory.findMany({
      where: { userId: session.user.id },
      include: { recipe: true },
      orderBy: { brewedAt: "desc" },
    })

    return NextResponse.json(brewHistory)
  } catch (error) {
    console.error("Error fetching brew history:", error)
    return NextResponse.json(
      { error: "Failed to fetch brew history" },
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
    const parsed = createBrewHistorySchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid data", issues: parsed.error.issues },
        { status: 400 }
      )
    }

    // Verify the recipe belongs to the user
    const recipe = await db.recipe.findUnique({
      where: { id: parsed.data.recipeId },
    })

    if (!recipe) {
      return NextResponse.json({ error: "Recipe not found" }, { status: 404 })
    }

    if (recipe.userId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const brewHistory = await db.brewHistory.create({
      data: {
        userId: session.user.id,
        recipeId: parsed.data.recipeId,
        rating: parsed.data.rating ?? undefined,
        notes: parsed.data.notes ?? undefined,
        brewedAt: parsed.data.brewedAt ?? new Date(),
      },
      include: { recipe: true },
    })

    return NextResponse.json(brewHistory, { status: 201 })
  } catch (error) {
    console.error("Error creating brew history:", error)
    return NextResponse.json(
      { error: "Failed to create brew history entry" },
      { status: 500 }
    )
  }
}
