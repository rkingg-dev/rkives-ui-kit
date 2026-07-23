import Link from "next/link"
import { Layers, Puzzle, ExternalLink, LayoutDashboard, ArrowUpRight } from "lucide-react"
import { FadeIn, ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations"

const sections = [
  {
    href: "/components/components",
    label: "Components",
    desc: "55 compact UI components built with Radix primitives, Tailwind tokens, and Lucide icons — dialogs, dropdowns, selects, tables, and more.",
    icon: Puzzle,
  },
  {
    href: "/components/blocks",
    label: "Blocks",
    desc: "Pre-built composite patterns that combine multiple components into ready-to-use sections — dashboards, forms, auth pages, and data views.",
    icon: Layers,
  },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 lg:py-24">
      <div className="mx-auto mb-20 max-w-2xl text-center">
        <div className="mb-6 inline-flex h-7 items-center gap-2 rounded-md border border-border bg-secondary px-3 font-mono text-[11px] text-accent">
          {"</>"} rkives ui kit
        </div>
        <h1 className="mb-4 text-5xl font-semibold tracking-tight">
          Dashboard components,<br />built for myself
        </h1>
        <p className="mx-auto mb-8 max-w-lg text-sm leading-6 text-muted-foreground">
          I built this collection of copy-paste React components for my own projects.
          Sharing it publicly in case it&apos;s useful to you too. Free to use, fork, or remix.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="https://github.com/rkingg-dev/rkives-ui-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-7 items-center gap-2 rounded-md border border-border-control bg-secondary px-3 text-[13px] text-foreground transition-colors hover:border-strong hover:bg-selection"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            GitHub
          </Link>
        </div>
      </div>

      <ScrollReveal>
        <div className="mb-8 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Quick start</p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mx-auto mb-4 grid max-w-xl gap-3">
          <FadeIn delay={0}>
            <div className="overflow-hidden rounded-lg border border-border bg-[#0a0a0a]">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-[11px] text-muted-foreground">add all components</span>
              </div>
              <pre className="overflow-x-auto p-5">
                <code className="font-mono text-sm leading-7 text-muted-foreground">
                  <span className="text-green-400">$</span>{' '}
                  <span className="text-foreground">npx shadcn@latest add</span>
                  {' '}https://rkives.rkingg.com/r/all
                </code>
              </pre>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-lg border border-border bg-[#0a0a0a]">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                  <LayoutDashboard className="mr-1.5 inline-block h-3 w-3" />
                  full dashboard
                </span>
              </div>
              <pre className="overflow-x-auto p-5">
                <code className="font-mono text-sm leading-7 text-muted-foreground">
                  <span className="text-green-400">$</span>{' '}
                  <span className="text-foreground">npx shadcn@latest add</span>
                  {' '}https://rkives.rkingg.com/r/dashboard
                </code>
              </pre>
            </div>
          </FadeIn>
        </div>
      </ScrollReveal>

      <p className="mb-20 text-center text-[13px] text-muted-foreground">
        After adding, install peer deps: <code className="text-accent">npm install recharts @tanstack/react-table react-day-picker sonner date-fns</code>
      </p>

      <ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <FadeIn key={section.href}>
                <Link href={section.href} className="group block rounded-md border border-border bg-card p-6 transition-all duration-200 hover:border-strong hover:shadow-sm">
                  <Icon className="mb-3 h-5 w-5 text-accent transition-transform duration-200 group-hover:scale-110" />
                  <h3 className="mb-1 text-sm font-medium">{section.label}</h3>
                  <p className="text-[13px] leading-5 text-muted-foreground">{section.desc}</p>
                </Link>
              </FadeIn>
            )
          })}
        </div>
      </ScrollReveal>
    </div>
  )
}
