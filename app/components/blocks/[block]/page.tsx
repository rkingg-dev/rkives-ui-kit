"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import dynamic from "next/dynamic"

const blockComponents: Record<string, { component: React.ComponentType<any>; title: string; desc: string; code: string; props?: Record<string, any>; fullWidth?: boolean }> = {
  "pricing-table": {
    component: dynamic(() => import("@/components/blocks/pricing-table").then((m) => m.PricingTable), { ssr: false }),
    title: "Pricing Table",
    desc: "Three-tier pricing comparison with feature lists and CTAs.",
    props: {
      tiers: [
        { name: "Starter", price: "$9", period: "mo", description: "For small projects", features: ["5 projects", "1 GB storage", "Basic analytics"], cta: "Get started" },
        { name: "Pro", price: "$29", period: "mo", description: "For growing teams", features: ["Unlimited projects", "10 GB storage", "Advanced analytics", "Priority support"], highlighted: true, cta: "Start free trial" },
        { name: "Enterprise", price: "$99", period: "mo", description: "For large orgs", features: ["Custom limits", "100 GB storage", "Dedicated support", "Custom integrations"], cta: "Contact sales" },
      ],
    },
    code: `<PricingTable
  tiers={[
    { name: "Starter", price: "$9", period: "mo", features: ["5 projects", "1 GB storage"] },
    { name: "Pro", price: "$29", period: "mo", highlighted: true, features: ["Unlimited", "10 GB storage"] },
    { name: "Enterprise", price: "$99", period: "mo", features: ["Custom", "100 GB storage"] },
  ]}
/>`,
    fullWidth: true,
  },
  "testimonial-card": {
    component: dynamic(() => import("@/components/blocks/testimonial-card").then((m) => m.TestimonialCard), { ssr: false }),
    title: "Testimonial Card",
    desc: "Customer quote with avatar, name, and role.",
    props: {
      quote: "rkives saved us weeks of dashboard development. The components feel cohesive and the dark theme just works.",
      author: "Sarah Chen",
      title: "CTO at Acme",
      avatar: "/avatars/sarah.jpg",
      rating: 5,
    },
    code: `<TestimonialCard
  quote="rkives saved us weeks of dashboard development."
  author="Sarah Chen"
  title="CTO at Acme"
/>`,
  },
  "stats-row": {
    component: dynamic(() => import("@/components/blocks/stats-row").then((m) => m.StatsRow), { ssr: false }),
    title: "Stats Row",
    desc: "Horizontal metric cards for KPI snapshots.",
    props: {
      stats: [
        { label: "Revenue", value: "$48,295", change: "+14.5%" },
        { label: "Users", value: "2,340", change: "+8.2%" },
        { label: "Uptime", value: "99.9%", change: "+0.1%" },
      ],
    },
    code: `<StatsRow stats={[
  { label: "Revenue", value: "$48,295", change: "+14.5%" },
  { label: "Users", value: "2,340", change: "+8.2%" },
  { label: "Uptime", value: "99.9%", change: "+0.1%" },
]} />`,
    fullWidth: true,
  },
  "newsletter-signup": {
    component: dynamic(() => import("@/components/blocks/newsletter-signup").then((m) => m.NewsletterSignup), { ssr: false }),
    title: "Newsletter Signup",
    desc: "Email capture form with heading and description.",
    props: {
      title: "Stay in the loop",
      description: "Get updates on new components and features.",
    },
    code: `<NewsletterSignup
  title="Stay in the loop"
  description="Get updates on new components and features."
/>`,
  },
  "error-page": {
    component: dynamic(() => import("@/components/blocks/error-page").then((m) => m.ErrorPage), { ssr: false }),
    title: "Error Page",
    desc: "404/500 page with illustration and back link.",
    props: {
      code: "404",
    },
    code: `<ErrorPage code="404" />`,
    fullWidth: true,
  },
  "file-manager": {
    component: dynamic(() => import("@/components/blocks/file-manager").then((m) => m.FileManager), { ssr: false }),
    title: "File Manager",
    desc: "Folder tree with file list, breadcrumbs, and actions.",
    props: {
      files: [
        { id: "1", name: "Documents", type: "folder", modified: "2 hours ago" },
        { id: "2", name: "Images", type: "folder", modified: "Yesterday" },
        { id: "3", name: "readme.md", type: "file", fileType: "document", size: "4 KB", modified: "3 days ago" },
        { id: "4", name: "design.png", type: "file", fileType: "image", size: "2.4 MB", modified: "Last week" },
        { id: "5", name: "deploy.yml", type: "file", fileType: "document", size: "1 KB", modified: "5 days ago" },
      ],
    },
    code: `<FileManager files={[
  { id: "1", name: "Documents", type: "folder" },
  { id: "2", name: "readme.md", type: "file", fileType: "document", size: "4 KB" },
]} />`,
    fullWidth: true,
  },
  "login-form": {
    component: dynamic(() => import("@/components/blocks/login-form").then((m) => m.LoginForm), { ssr: false }),
    title: "Login Form",
    desc: "Email/password login with social auth buttons.",
    code: `<LoginForm />`,
  },
  "sign-up-form": {
    component: dynamic(() => import("@/components/blocks/sign-up-form").then((m) => m.SignUpForm), { ssr: false }),
    title: "Sign Up Form",
    desc: "Registration form with name, email, password fields.",
    code: `<SignUpForm />`,
  },
  "forgot-password-form": {
    component: dynamic(() => import("@/components/blocks/forgot-password-form").then((m) => m.ForgotPasswordForm), { ssr: false }),
    title: "Forgot Password",
    desc: "Password reset request form.",
    code: `<ForgotPasswordForm />`,
  },
  "update-password-form": {
    component: dynamic(() => import("@/components/blocks/update-password-form").then((m) => m.UpdatePasswordForm), { ssr: false }),
    title: "Update Password",
    desc: "Change password form with current/new fields.",
    code: `<UpdatePasswordForm />`,
  },
  "social-auth-buttons": {
    component: dynamic(() => import("@/components/blocks/social-auth-buttons").then((m) => m.SocialAuthButtons), { ssr: false }),
    title: "Social Auth Buttons",
    desc: "Google, GitHub, and Twitter login buttons.",
    code: `<SocialAuthButtons />`,
  },
  "current-user-avatar": {
    component: dynamic(() => import("@/components/blocks/current-user-avatar").then((m) => m.CurrentUserAvatar), { ssr: false }),
    title: "Current User Avatar",
    desc: "Avatar with dropdown for user menu.",
    code: `<CurrentUserAvatar />`,
  },
  "avatar-stack": {
    component: dynamic(() => import("@/components/blocks/avatar-stack").then((m) => m.AvatarStack), { ssr: false }),
    title: "Avatar Stack",
    desc: "Overlapping avatars for team/collaborator display.",
    props: {
      users: [
        { name: "Alice", imageUrl: "/avatars/alice.jpg" },
        { name: "Bob", imageUrl: "/avatars/bob.jpg" },
        { name: "Charlie", imageUrl: "/avatars/charlie.jpg" },
        { name: "Diana", imageUrl: "/avatars/diana.jpg" },
      ],
    },
    code: `<AvatarStack
  users={[
    { name: "Alice", imageUrl: "/avatars/alice.jpg" },
    { name: "Bob", imageUrl: "/avatars/bob.jpg" },
    { name: "Charlie", imageUrl: "/avatars/charlie.jpg" },
  ]}
/>`,
  },
  "dropzone": {
    component: dynamic(() => import("@/components/blocks/dropzone").then((m) => m.Dropzone), { ssr: false }),
    title: "Dropzone",
    desc: "Drag-and-drop file upload area.",
    code: `<Dropzone>
  <DropzoneEmptyState />
</Dropzone>`,
    fullWidth: true,
  },
  "infinite-list": {
    component: dynamic(() => import("@/components/blocks/infinite-list").then((m) => m.InfiniteList), { ssr: false }),
    title: "Infinite List",
    desc: "Scrollable list with infinite loading.",
    props: {
      data: [
        { id: "1", name: "Item one" },
        { id: "2", name: "Item two" },
        { id: "3", name: "Item three" },
        { id: "4", name: "Item four" },
        { id: "5", name: "Item five" },
      ],
      renderItem: (item: any) => (
        <div className="flex items-center gap-3 rounded-md border border-border p-3">
          <span className="text-sm">{item.name}</span>
        </div>
      ),
      hasMore: true,
      isFetching: false,
      onLoadMore: () => {},
    },
    code: `<InfiniteList
  data={items}
  renderItem={(item) => <div>{item.name}</div>}
  hasMore={true}
  isFetching={false}
  onLoadMore={() => fetchNextPage()}
/>`,
    fullWidth: true,
  },
  "realtime-chat": {
    component: dynamic(() => import("@/components/blocks/realtime-chat").then((m) => m.RealtimeChat), { ssr: false }),
    title: "Realtime Chat",
    desc: "Chat interface with messages and input.",
    props: {
      messages: [
        { id: "1", content: "Hey, how's the deployment going?", user: { name: "Alice", id: "a1" }, createdAt: new Date(Date.now() - 120000).toISOString() },
        { id: "2", content: "Almost done, just running tests now.", user: { name: "Bob", id: "b1" }, createdAt: new Date(Date.now() - 60000).toISOString() },
        { id: "3", content: "Looks good to me!", user: { name: "Alice", id: "a1" }, createdAt: new Date().toISOString() },
      ],
      currentUser: "Bob",
    },
    code: `<RealtimeChat
  messages={messages}
  currentUser="Bob"
/>`,
    fullWidth: true,
  },
  "realtime-cursor": {
    component: dynamic(() => import("@/components/blocks/realtime-cursor").then((m) => m.RealtimeCursors), { ssr: false }),
    title: "Realtime Cursor",
    desc: "Collaborative cursor overlay for multiplayer.",
    code: `<RealtimeCursors />`,
    fullWidth: true,
  },
}

const titleCase = (value: string) =>
  value.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" ")

export default function BlockDetailPage() {
  const params = useParams<{ block: string }>()
  const slug = params.block
  const block = blockComponents[slug]

  if (!block) {
    return (
      <div className="mx-auto max-w-4xl py-20 text-center">
        <p className="text-muted-foreground">Block not found.</p>
      </div>
    )
  }

  const Component = block.component

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-8">{block.title}</h1>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{block.desc}</p>
      </div>

      <section className="overflow-visible rounded-md border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Example</p>
        </div>
        <div className={block.fullWidth ? "p-6" : "flex min-h-56 items-center justify-center p-6"}>
          {block.props ? <Component {...block.props} /> : <Component />}
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Import</CardTitle>
            <CardDescription>Copy-paste path.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <code className="block rounded-md border border-border bg-secondary p-3 font-mono text-xs leading-5 text-muted-foreground">
              {`import { ${block.title.replace(/\s/g, "")} } from "@/components/blocks/${slug}"`}
            </code>
            <p className="font-mono text-[11px] text-muted-foreground">
              or add via CLI —{" "}
              <code className="text-accent">npx shadcn@latest add https://rkives.rkingg.com/r/{slug}</code>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
