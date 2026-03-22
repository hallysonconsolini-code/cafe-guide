import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const methods = await db.method.findMany({
      orderBy: { name: "asc" },
    })

    return NextResponse.json(methods)
  } catch (error) {
    console.error("Error fetching methods:", error)
    return NextResponse.json(
      { error: "Failed to fetch methods" },
      { status: 500 }
    )
  }
}
