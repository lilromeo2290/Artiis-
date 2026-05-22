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
      // Only return video files
      const videoFiles = files.filter((f) =>
        /\.(mp4|webm|ogg|mov|avi|mkv)$/i.test(f)
      )

      // Sort by name
      videoFiles.sort()

      const videos = videoFiles.map((f) => ({
        filename: f,
        path: `/${safeFolder}/${f}`,
      }))

      return NextResponse.json({ videos })
    } catch {
      return NextResponse.json({ videos: [] })
    }
  } catch (error) {
    console.error("List videos error:", error)
    return NextResponse.json({ error: "Failed to list videos" }, { status: 500 })
  }
}
