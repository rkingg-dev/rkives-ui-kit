import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function GET() {
  const uiDir = path.join(process.cwd(), "components", "ui")

  const allDeps: string[] = []

  if (fs.existsSync(uiDir)) {
    const files = fs.readdirSync(uiDir)
      .filter((f) => f.endsWith(".tsx") && !f.endsWith(".stories.tsx"))
      .map((f) => f.replace(/\.tsx$/, ""))
    allDeps.push(...files)
  }

  const body = {
    name: "all",
    type: "components:ui" as const,
    registryDependencies: allDeps,
    files: [],
  }

  return NextResponse.json(body)
}
