import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Code, Layers, Sparkles, Wrench } from "lucide-react"

const changes = [
  {
    date: "Jul 18, 2026",
    items: [
      { type: "feature", icon: Layers, text: "8 new blocks: Team Members, Activity Feed, Notification List, Feature Grid, FAQ Section, Contact Form, Analytics Card, Invoice Table" },
      { type: "feature", icon: Sparkles, text: "5 more blocks: Settings Page, API Keys, Onboarding Wizard, Multi-step Form, Billing Page" },
      { type: "feature", icon: Code, text: "Dashboard registry — install with npx shadcn@latest add https://rkives.rkingg.com/r/dashboard" },
      { type: "feature", icon: Sparkles, text: "Global ⌘K command palette for searching components and blocks" },
      { type: "feature", icon: Sparkles, text: "Changelog page at /changelog" },
    ],
  },
  {
    date: "Jul 17, 2026",
    items: [
      { type: "feature", icon: Layers, text: "Added shadcn-style registry API at /r/[component]" },
      { type: "feature", icon: Layers, text: "7 new UI components: Breadcrumb, EmptyState, Stepper, Timeline, Rating, HoverCard, ContextMenu" },
      { type: "feature", icon: Layers, text: "6 blocks: PricingTable, TestimonialCard, StatsRow, NewsletterSignup, ErrorPage, FileManager" },
      { type: "feature", icon: Layers, text: "4 card blocks: Course Card, Blog Card, Product Card, Event Card" },
      { type: "feature", icon: Layers, text: "Auth blocks: LoginForm, SignUpForm, ForgotPasswordForm, UpdatePasswordForm, SocialAuthButtons" },
      { type: "change", icon: Wrench, text: "Rebuilt homepage with personal tone and shadcn add quick start" },
      { type: "change", icon: Wrench, text: "Simplified header nav to Components & Blocks + Dashboard only" },
      { type: "change", icon: Wrench, text: "Removed code samples from all detail pages" },
      { type: "change", icon: Wrench, text: "Fixed import path from @/components/rk-ui/ to @/components/ui/" },
    ],
  },
  {
    date: "Jul 16, 2026",
    items: [
      { type: "feature", icon: Layers, text: "Project initialization — Next.js 16 + Tailwind CSS v4" },
      { type: "feature", icon: Layers, text: "30+ UI components with Radix primitives" },
      { type: "feature", icon: Layers, text: "Full Supabase-style dashboard with 12 pages" },
      { type: "feature", icon: Layers, text: "Dark/light theme with localStorage persistence" },
      { type: "feature", icon: Layers, text: "GitHub repo published: github.com/rkingg-dev/rkives-ui-kit" },
    ],
  },
]

const typeStyles: Record<string, string> = {
  feature: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  change: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  fix: "border-sky-500/30 bg-sky-500/10 text-sky-400",
}

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-2xl">
        <Badge variant="secondary" className="mb-4">what&apos;s new</Badge>
        <h1 className="mb-2 text-3xl font-semibold">Changelog</h1>
        <p className="mb-12 text-sm leading-6 text-muted-foreground">
          Tracking every component, block, and improvement.
        </p>

        <div className="space-y-12">
          {changes.map((release) => (
            <div key={release.date}>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="shrink-0 font-mono text-[11px] font-medium text-muted-foreground">{release.date}</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="space-y-2">
                {release.items.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} className="flex items-start gap-3 rounded-lg border border-border p-3">
                      <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full", typeStyles[item.type])}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <p className="text-sm">{item.text}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ")
}
