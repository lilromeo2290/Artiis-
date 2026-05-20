import { NextRequest, NextResponse } from "next/server"
import { readdir } from "fs/promises"
import path from "path"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const folder = searchParams.get("folder")

    if (!folder) {
      return NextResponse.json({ error: "No folder specified" }, { status: 400 })
    }

    // Sanitize folder path
    const safeFolder = folder.replace(/[^a-zA-Z0-9\-_/]/g, "")
    if (safeFolder.includes("..")) {
      return NextResponse.json({ error: "Invalid folder path" }, { status: 400 })
    }

    const dirPath = path.join(process.cwd(), "public", safeFolder)

    try {
      const files = await readdir(dirPath)
      // Only return image files
      const imageFiles = files.filter((f) =>
        /\.(jpeg|jpg|png|gif|webp|svg)$/i.test(f)
      )

      // Sort by name
      imageFiles.sort()

      const images = imageFiles.map((f) => ({
        filename: f,
        path: `/${safeFolder}/${f}`,
      }))

      return NextResponse.json({ images })
    } catch {
      return NextResponse.json({ images: [] })
    }
  } catch (error) {
    console.error("List images error:", error)
    return NextResponse.json({ error: "Failed to list images" }, { status: 500 })
  }
}
