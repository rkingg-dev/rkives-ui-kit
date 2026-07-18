"use client"

import { useState, useId } from "react"
import { Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DocSection {
  id: string
  title: string
  content: React.ReactNode
}

export function ComponentDocs({
  name,
  description,
  tags,
  install,
  usage,
  composition,
  sections,
  sideContent,
}: {
  name: string
  description: string
  tags?: { label: string; href?: string }[]
  install?: string
  usage: string
  composition?: string
  sections: DocSection[]
  sideContent?: React.ReactNode
}) {
  return (
    <div className="flex gap-8">
      <div className="min-w-0 flex-1">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 font-[family-name:var(--font-display)] text-3xl font-bold">
            {name}
          </h1>
          <p className="mb-4 text-sm text-muted">{description}</p>
          {tags && (
            <div className="flex gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center rounded-md border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                >
                  {tag.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Sections */}
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mb-12 scroll-mt-24">
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-xl font-semibold">
              {section.title}
            </h2>
            {section.content}
          </section>
        ))}
      </div>

      {/* Right sidebar - On This Page */}
      {sections.length > 0 && (
        <aside className="hidden w-48 shrink-0 xl:block">
          <div className="sticky top-20">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              On This Page
            </p>
            <ul className="space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </div>
  )
}

export function InstallSection({ code }: { code: string }) {
  return (
    <div className="mb-4">
      <CodeBlock code={code} />
    </div>
  )
}

export function UsageSection({ code }: { code: string }) {
  return (
    <div>
      <CodeBlock code={code} />
    </div>
  )
}

export function CompositionSection({ code }: { code: string }) {
  return (
    <div>
      <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 text-sm leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function Preview({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-4",
        className
      )}
    >
      {children}
    </div>
  )
}

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative">
      <pre className="overflow-x-auto rounded-lg border border-border bg-[var(--foreground)]/5 p-4 text-sm">
        <code className="text-[var(--foreground)]">{code}</code>
      </pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code)
          } catch {
            // Clipboard can be blocked in preview or embedded browsers.
          }
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        }}
        className="absolute right-2 top-2 rounded-md p-1.5 text-muted-foreground hover:bg-[var(--foreground)]/10 hover:text-foreground"
      >
        {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  )
}
