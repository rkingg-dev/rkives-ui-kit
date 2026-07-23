"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, CreditCard, FileText, BarChart3, Mail, AlertTriangle, Folder, Users, Lock, Key, UserPlus, RefreshCw, Upload, List, MessageSquare, Layout, BookOpen, Newspaper, ShoppingBag, Calendar, Activity, Bell, HelpCircle, LineChart, Receipt, Settings, KeyRound, GraduationCap, ClipboardList } from "lucide-react"

const blocks = [
  { slug: "pricing-table", name: "Pricing Table", desc: "Three-tier pricing comparison with feature lists and CTAs.", icon: CreditCard },
  { slug: "testimonial-card", name: "Testimonial Card", desc: "Customer quote with avatar, name, and role.", icon: FileText },
  { slug: "stats-row", name: "Stats Row", desc: "Horizontal metric cards for KPI snapshots.", icon: BarChart3 },
  { slug: "newsletter-signup", name: "Newsletter Signup", desc: "Email capture form with heading and description.", icon: Mail },
  { slug: "error-page", name: "Error Page", desc: "404/500 page with illustration and back link.", icon: AlertTriangle },
  { slug: "file-manager", name: "File Manager", desc: "Folder tree with file list, breadcrumbs, and actions.", icon: Folder },
  { slug: "login-form", name: "Login Form", desc: "Email/password login with social auth buttons.", icon: Lock },
  { slug: "sign-up-form", name: "Sign Up Form", desc: "Registration form with name, email, password fields.", icon: UserPlus },
  { slug: "forgot-password-form", name: "Forgot Password", desc: "Password reset request form.", icon: Key },
  { slug: "update-password-form", name: "Update Password", desc: "Change password form with current/new fields.", icon: RefreshCw },
  { slug: "social-auth-buttons", name: "Social Auth Buttons", desc: "Google, GitHub, and Twitter login buttons.", icon: Users },
  { slug: "current-user-avatar", name: "Current User Avatar", desc: "Avatar with dropdown for user menu.", icon: Users },
  { slug: "avatar-stack", name: "Avatar Stack", desc: "Overlapping avatars for team/collaborator display.", icon: Users },
  { slug: "dropzone", name: "Dropzone", desc: "Drag-and-drop file upload area.", icon: Upload },
  { slug: "infinite-list", name: "Infinite List", desc: "Scrollable list with infinite loading.", icon: List },
  { slug: "realtime-chat", name: "Realtime Chat", desc: "Chat interface with messages and input.", icon: MessageSquare },
  { slug: "realtime-cursor", name: "Realtime Cursor", desc: "Collaborative cursor overlay for multiplayer.", icon: Layout },
  { slug: "course-card", name: "Course Card", desc: "Course listing cards with gradient thumbnails, rating, price, and enroll CTA.", icon: BookOpen },
  { slug: "blog-card", name: "Blog Card", desc: "Blog article cards with category badges, excerpt, and read time.", icon: Newspaper },
  { slug: "product-card", name: "Product Card", desc: "E-commerce product cards with rating, price, and add-to-cart.", icon: ShoppingBag },
  { slug: "event-card", name: "Event Card", desc: "Event listing cards with date, location, and registration.", icon: Calendar },
  { slug: "team-members", name: "Team Members", desc: "Team member roster with status badges and invite button.", icon: Users },
  { slug: "activity-feed", name: "Activity Feed", desc: "Timeline-style activity log with type-based icons.", icon: Activity },
  { slug: "notification-list", name: "Notification List", desc: "Notification list with read/unread states and types.", icon: Bell },
  { slug: "feature-grid", name: "Feature Grid", desc: "Responsive feature grid cards with icons and descriptions.", icon: Layout },
  { slug: "faq-section", name: "FAQ Section", desc: "Collapsible accordion FAQ with expand/collapse interaction.", icon: HelpCircle },
  { slug: "contact-form", name: "Contact Form", desc: "Contact form with name, email, message fields and success state.", icon: Mail },
  { slug: "analytics-card", name: "Analytics Card", desc: "KPI metrics card with trend indicators and type icons.", icon: LineChart },
  { slug: "invoice-table", name: "Invoice Table", desc: "Invoice listing with status badges, dates, and download action.", icon: Receipt },
  { slug: "settings-page", name: "Settings Page", desc: "Tabbed settings card with General, Notifications, Security, and Appearance sections.", icon: Settings },
  { slug: "api-keys", name: "API Keys", desc: "API key management with visibility toggle, copy, revoke, and create actions.", icon: KeyRound },
  { slug: "onboarding-wizard", name: "Onboarding Wizard", desc: "Multi-step onboarding flow with profile setup, team invite, and plan selection.", icon: GraduationCap },
  { slug: "multi-step-form", name: "Multi-step Form", desc: "Three-step checkout form with info, payment, and confirmation stages.", icon: ClipboardList },
  { slug: "billing-page", name: "Billing Page", desc: "Billing overview with current plan, payment method, and recent invoices.", icon: CreditCard },
]

export default function BlocksListPage() {
  const [query, setQuery] = useState("")

  const filtered = blocks.filter(
    (block) =>
      block.name.toLowerCase().includes(query.toLowerCase()) ||
      block.desc.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="w-full">
      <div className="mb-8 rk-reveal">
        <Badge variant="secondary" className="mb-4">composite patterns</Badge>
        <h1 className="mb-2 text-3xl font-semibold">Blocks</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          {blocks.length} pre-built patterns that combine multiple rkives components.
        </p>
      </div>

      <div className="mb-6 rk-reveal">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search blocks..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((block, index) => (
          <Link key={block.slug} href={`/components/blocks/${block.slug}`}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03, ease: [0.33, 1, 0.68, 1] }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="h-full transition-colors hover:border-strong rk-reveal">
                <CardHeader className="p-4">
                  <div className="mb-2 flex items-center gap-2 text-accent">
                    <block.icon className="h-4 w-4" />
                    <CardTitle>{block.name}</CardTitle>
                  </div>
                  <CardDescription>{block.desc}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-sm text-muted-foreground">No blocks match &ldquo;{query}&rdquo;</p>
        </div>
      )}
    </div>
  )
}
