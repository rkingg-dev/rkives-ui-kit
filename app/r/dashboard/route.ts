import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const dashboardDirs = ["app/dashboard", "components/dashboard"]

const radixPackages = new Set([
  "@radix-ui/react-accordion", "@radix-ui/react-alert-dialog", "@radix-ui/react-avatar",
  "@radix-ui/react-checkbox", "@radix-ui/react-collapsible", "@radix-ui/react-context-menu",
  "@radix-ui/react-dialog", "@radix-ui/react-dropdown-menu", "@radix-ui/react-hover-card",
  "@radix-ui/react-label", "@radix-ui/react-popover", "@radix-ui/react-progress",
  "@radix-ui/react-radio-group", "@radix-ui/react-scroll-area", "@radix-ui/react-select",
  "@radix-ui/react-separator", "@radix-ui/react-slider", "@radix-ui/react-slot",
  "@radix-ui/react-switch", "@radix-ui/react-tabs", "@radix-ui/react-toast",
  "@radix-ui/react-tooltip",
])

function getDirsRecursive(dir: string): string[] {
  const entries: string[] = []
  const readDir = (current: string) => {
    let items: string[]
    try { items = fs.readdirSync(current) } catch { return }
    for (const item of items) {
      const full = path.join(current, item)
      const stat = fs.statSync(full)
      if (stat.isDirectory()) {
        entries.push(full)
        readDir(full)
      } else if (item.endsWith(".tsx")) {
        entries.push(full)
      }
    }
  }
  readDir(dir)
  return entries.filter((e) => !e.endsWith("/page.tsx") || e === dir + "/page.tsx" || !e.includes("/components/"))
}

export async function GET() {
  const files: Array<{ path: string; type: string; content: string }> = []
  const dependencies = new Set<string>()
  const registryDependencies = new Set<string>()

  const importRegex = /^import .+ from ["']([^"']+)["']/

  const processFile = (filePath: string, outputPath: string) => {
    const content = fs.readFileSync(filePath, "utf-8")
    files.push({ path: outputPath, type: "registry:file", content })

    for (const line of content.split("\n")) {
      const match = line.match(importRegex)
      if (!match) continue
      const importPath = match[1]

      if (importPath === "@/lib/utils") {
        registryDependencies.add("utils")
      } else if (importPath.startsWith("@/components/ui/")) {
        const slug = importPath.replace("@/components/ui/", "")
        registryDependencies.add(slug)
      } else if (importPath.startsWith("@/components/dashboard/") || importPath.startsWith("./") || importPath.startsWith("../")) {
        continue
      } else if (importPath === "@/components/theme-provider") {
        registryDependencies.add("theme-provider")
      } else if (importPath.startsWith("@/app/")) {
        continue
      } else if (importPath.startsWith("next") || importPath === "react") {
        continue
      } else if (importPath.startsWith("react/")) {
        continue
      } else {
        if (radixPackages.has(importPath)) {
          dependencies.add(importPath)
        } else {
          dependencies.add(importPath)
        }
      }
    }
  }

  // Process app/dashboard files
  const appDir = path.join(process.cwd(), "app", "dashboard")
  for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const subPagePath = path.join(appDir, entry.name, "page.tsx")
      if (fs.existsSync(subPagePath)) {
        processFile(subPagePath, `app/dashboard/${entry.name}/page.tsx`)
      }
      const subDir = path.join(appDir, entry.name)
      for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
        if (sub.isDirectory()) {
          const deepPagePath = path.join(subDir, sub.name, "page.tsx")
          if (fs.existsSync(deepPagePath)) {
            processFile(deepPagePath, `app/dashboard/${entry.name}/${sub.name}/page.tsx`)
          }
        }
      }
    } else if (entry.name === "layout.tsx" || entry.name === "page.tsx") {
      processFile(path.join(appDir, entry.name), `app/dashboard/${entry.name}`)
    }
  }

  // Process components/dashboard files
  const compDir = path.join(process.cwd(), "components", "dashboard")
  for (const entry of fs.readdirSync(compDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".tsx")) {
      processFile(path.join(compDir, entry.name), `components/dashboard/${entry.name}`)
    }
  }

  // Add theme-provider as a dependency file
  const themeProviderPath = path.join(process.cwd(), "components", "theme-provider.tsx")
  if (fs.existsSync(themeProviderPath)) {
    files.push({
      path: "components/theme-provider.tsx",
      type: "registry:file",
      content: fs.readFileSync(themeProviderPath, "utf-8"),
    })
  }

  // Clean up registry deps - remove "utils" as a reg dep, we'll handle it
  registryDependencies.delete("utils")

  const body: Record<string, unknown> = {
    name: "dashboard",
    type: "registry:block",
    title: "Dashboard",
    description: "Full Supabase-style dashboard with analytics, ecommerce, kanban, settings, and more.",
    dependencies: Array.from(dependencies).sort(),
    registryDependencies: Array.from(registryDependencies).sort(),
    files,
  }

  // Add utils
  const utilsPath = path.join(process.cwd(), "lib", "utils.ts")
  if (fs.existsSync(utilsPath)) {
    body.tailwind = { config: { theme: { extend: {} } } }
    body.cssVars = {}
    files.push({
      path: "lib/utils.ts",
      type: "registry:lib",
      content: fs.readFileSync(utilsPath, "utf-8"),
    })
  }

  return NextResponse.json(body)
}
