import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const radixPackages = new Set([
  "@radix-ui/react-accordion",
  "@radix-ui/react-alert-dialog",
  "@radix-ui/react-avatar",
  "@radix-ui/react-checkbox",
  "@radix-ui/react-collapsible",
  "@radix-ui/react-context-menu",
  "@radix-ui/react-dialog",
  "@radix-ui/react-dropdown-menu",
  "@radix-ui/react-hover-card",
  "@radix-ui/react-label",
  "@radix-ui/react-popover",
  "@radix-ui/react-progress",
  "@radix-ui/react-radio-group",
  "@radix-ui/react-scroll-area",
  "@radix-ui/react-select",
  "@radix-ui/react-separator",
  "@radix-ui/react-slider",
  "@radix-ui/react-slot",
  "@radix-ui/react-switch",
  "@radix-ui/react-tabs",
  "@radix-ui/react-toast",
  "@radix-ui/react-tooltip",
])

const npmDependencyMap: Record<string, string[]> = {
  "lucide-react": ["lucide-react"],
  "react-day-picker": ["react-day-picker", "date-fns"],
  recharts: ["recharts"],
  sonner: ["sonner"],
}

function isNpmPackage(importPath: string): boolean {
  if (importPath.startsWith("@radix-ui/")) return true
  if (importPath.startsWith("react") || importPath.startsWith("next/") || importPath.startsWith("next")) return false
  if (importPath.startsWith(".") || importPath.startsWith("@/")) return false
  return true
}

function isRegDependency(importPath: string): boolean {
  return importPath.startsWith("@/components/ui/") || importPath.startsWith("@/components/blocks/")
}

function isLibUtil(importPath: string): boolean {
  return importPath === "@/lib/utils"
}

function getComponentSlug(importPath: string): string | null {
  const match = importPath.match(/@\/components\/(ui|blocks)\/(.+)/)
  return match ? match[2] : null
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ component: string }> }
) {
  const { component } = await params

  const uiPath = path.join(process.cwd(), "components", "ui", `${component}.tsx`)
  const blocksPath = path.join(process.cwd(), "components", "blocks", `${component}.tsx`)
  const blockWithDir = path.join(process.cwd(), "components", "blocks", component, "page.tsx")

  let filePath: string | null = null
  let type: "components:ui" | "components:block" = "components:ui"

  if (fs.existsSync(uiPath)) {
    filePath = uiPath
    type = "components:ui"
  } else if (fs.existsSync(blocksPath)) {
    filePath = blocksPath
    type = "components:block"
  } else if (fs.existsSync(blockWithDir)) {
    filePath = blockWithDir
    type = "components:block"
  }

  if (!filePath) {
    return NextResponse.json({ error: "Component not found" }, { status: 404 })
  }

  const content = fs.readFileSync(filePath, "utf-8")
  const lines = content.split("\n")

  const dependencies = new Set<string>()
  const registryDependencies = new Set<string>()
  const files: Array<{ path: string; type: string; content: string }> = []

  const importRegex = /^import .+ from ["']([^"']+)["']/

  for (const line of lines) {
    const match = line.match(importRegex)
    if (!match) continue
    const importPath = match[1]

    if (isLibUtil(importPath)) {
      registryDependencies.add("utils")
    } else if (isRegDependency(importPath)) {
      const slug = getComponentSlug(importPath)
      if (slug) registryDependencies.add(slug)
    } else if (isNpmPackage(importPath)) {
      if (radixPackages.has(importPath)) {
        dependencies.add(importPath)
      } else {
        dependencies.add(importPath)
      }
    }
  }

  files.push({
    path: `components/${type === "components:ui" ? "ui" : "blocks"}/${component}.tsx`,
    type,
    content,
  })

  const body: Record<string, unknown> = {
    name: component,
    type,
    dependencies: Array.from(dependencies),
    registryDependencies: Array.from(registryDependencies),
    files,
  }

  if (registryDependencies.has("utils")) {
    const utilsPath = path.join(process.cwd(), "lib", "utils.ts")
    if (fs.existsSync(utilsPath)) {
      const utilsContent = fs.readFileSync(utilsPath, "utf-8")
      body.tailwind = {
        config: {
          theme: {
            extend: {},
          },
        },
      }
      body.cssVars = {}
      files.push({
        path: "lib/utils.ts",
        type: "components:lib",
        content: utilsContent,
      })
    }
  }

  return NextResponse.json(body)
}
