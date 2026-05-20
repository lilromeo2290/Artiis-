import { NextRequest, NextResponse } from "next/server"
import { writeFile } from "fs/promises"
import path from "path"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null
    const folder = formData.get("folder") as string | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (!folder) {
      return NextResponse.json({ error: "No folder specified" }, { status: 400 })
    }

    // Sanitize folder path — only allow alphanumeric, hyphens, underscores
    const safeFolder = folder.replace(/[^a-zA-Z0-9\-_/]/g, "")
    if (safeFolder.includes("..")) {
      return NextResponse.json({ error: "Invalid folder path" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Generate unique filename
    const ext = path.extname(file.name) || ".jpeg"
    const timestamp = Date.now()
    const randomSuffix = Math.random().toString(36).substring(2, 8)
    const filename = `${timestamp}-${randomSuffix}${ext}`

    const filePath = path.join(process.cwd(), "public", safeFolder, filename)

    await writeFile(filePath, buffer)

    const publicPath = `/${safeFolder}/${filename}`

    return NextResponse.json({
      success: true,
      path: publicPath,
      filename,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
