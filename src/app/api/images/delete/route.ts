import { NextRequest, NextResponse } from "next/server"
import { unlink } from "fs/promises"
import path from "path"

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const folder = searchParams.get("folder")
    const filename = searchParams.get("filename")

    if (!folder || !filename) {
      return NextResponse.json({ error: "Missing folder or filename" }, { status: 400 })
    }

    // Sanitize inputs
    const safeFolder = folder.replace(/[^a-zA-Z0-9\-_/]/g, "")
    const safeFilename = filename.replace(/[^a-zA-Z0-9\-_.]/g, "")

    if (safeFolder.includes("..") || safeFilename.includes("..")) {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 })
    }

    const filePath = path.join(process.cwd(), "public", safeFolder, safeFilename)

    await unlink(filePath)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete error:", error)
    return NextResponse.json({ error: "Delete failed" }, { status: 500 })
  }
}
