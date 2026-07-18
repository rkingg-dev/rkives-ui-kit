import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function GET() {
  const uiDir = path.join(process.cwd(), "components", "ui")
  const blocksDir = path.join(process.cwd(), "components", "blocks")

  const items: Array<{ name: string; type: string; dependencies?: string[] }> = []

  if (fs.existsSync(uiDir)) {
    const files = fs.readdirSync(uiDir).filter((f) => f.endsWith(".tsx") && !f.endsWith(".stories.tsx"))
    for (const file of files) {
      items.push({
        name: file.replace(/\.tsx$/, ""),
        type: "components:ui",
      })
    }
  }

  if (fs.existsSync(blocksDir)) {
    const files = fs.readdirSync(blocksDir).filter((f) => f.endsWith(".tsx"))
    for (const file of files) {
      items.push({
        name: file.replace(/\.tsx$/, ""),
        type: "components:block",
      })
    }
  }

  return NextResponse.json({ items })
}
