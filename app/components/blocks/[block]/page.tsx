"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FadeIn } from "@/components/animations"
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
  "course-card": {
    component: dynamic(() => import("@/components/blocks/course-card").then((m) => m.CourseCards), { ssr: false }),
    title: "Course Card",
    desc: "Course listing cards with gradient thumbnails, rating, price, and enroll CTA.",
    props: {
      courses: [
        { title: "Full-Stack Dashboard Development", instructor: "R King Garcia", category: "Development", rating: 4.8, students: 1240, lessons: 24, duration: "8h 30m", price: "$49", originalPrice: "$99" },
        { title: "Advanced React Patterns", instructor: "Sarah Chen", category: "Frontend", rating: 4.9, students: 890, lessons: 18, duration: "6h 15m", price: "$39", originalPrice: "$79" },
        { title: "UI Design for Developers", instructor: "Marcus Webb", category: "Design", rating: 4.7, students: 2100, lessons: 12, duration: "4h 45m", price: "$29" },
      ],
    },
    code: `<CourseCards courses={[
  { title: "Full-Stack Dashboard Development", instructor: "R King Garcia", category: "Development", rating: 4.8, students: 1240, lessons: 24, duration: "8h 30m", price: "$49" },
  { title: "Advanced React Patterns", instructor: "Sarah Chen", category: "Frontend", rating: 4.9, students: 890, lessons: 18, duration: "6h 15m", price: "$39" },
  { title: "UI Design for Developers", instructor: "Marcus Webb", category: "Design", rating: 4.7, students: 2100, lessons: 12, duration: "4h 45m", price: "$29" },
]} />`,
    fullWidth: true,
  },
  "blog-card": {
    component: dynamic(() => import("@/components/blocks/blog-card").then((m) => m.BlogCards), { ssr: false }),
    title: "Blog Card",
    desc: "Blog article cards with category badges, excerpt, and read time.",
    props: {
      blogs: [
        { title: "Building Accessible Dashboard Components", excerpt: "Learn how to create accessible UI components that work for everyone, from keyboard navigation to screen readers.", author: "R King Garcia", date: "Mar 15", readTime: "5 min read", category: "Accessibility" },
        { title: "Optimizing React Renders in 2026", excerpt: "Deep dive into React 19's compiler, memo patterns, and when to use useMemo vs useCallback in real apps.", author: "Alex Rivera", date: "Mar 12", readTime: "8 min read", category: "Performance" },
        { title: "The State of CSS in 2026", excerpt: "From container queries to cascade layers — a practical guide to modern CSS features that actually improve your workflow.", author: "Emily Torres", date: "Mar 10", readTime: "6 min read", category: "CSS" },
      ],
    },
    code: `<BlogCards blogs={[
  { title: "Building Accessible Dashboard Components", excerpt: "Learn how to create accessible UI components.", author: "R King Garcia", date: "Mar 15", readTime: "5 min read", category: "Accessibility" },
  { title: "Optimizing React Renders in 2026", excerpt: "Deep dive into React 19's compiler and memo patterns.", author: "Alex Rivera", date: "Mar 12", readTime: "8 min read", category: "Performance" },
  { title: "The State of CSS in 2026", excerpt: "A practical guide to modern CSS features.", author: "Emily Torres", date: "Mar 10", readTime: "6 min read", category: "CSS" },
]} />`,
    fullWidth: true,
  },
  "product-card": {
    component: dynamic(() => import("@/components/blocks/product-card").then((m) => m.ProductCards), { ssr: false }),
    title: "Product Card",
    desc: "E-commerce product cards with rating, price, and add-to-cart.",
    props: {
      products: [
        { name: "Wireless Noise-Canceling Headphones", price: "$249", originalPrice: "$349", rating: 4.8, reviews: 342, badge: "Best seller" },
        { name: "Minimalist Mechanical Keyboard", price: "$159", rating: 4.6, reviews: 187, badge: "New" },
        { name: "Ultralight Laptop Stand", price: "$79", originalPrice: "$99", rating: 4.5, reviews: 523, badge: "Sale" },
      ],
    },
    code: `<ProductCards products={[
  { name: "Wireless Headphones", price: "$249", originalPrice: "$349", rating: 4.8, reviews: 342 },
  { name: "Mechanical Keyboard", price: "$159", rating: 4.6, reviews: 187 },
  { name: "Laptop Stand", price: "$79", originalPrice: "$99", rating: 4.5, reviews: 523 },
]} />`,
    fullWidth: true,
  },
  "event-card": {
    component: dynamic(() => import("@/components/blocks/event-card").then((m) => m.EventCards), { ssr: false }),
    title: "Event Card",
    desc: "Event listing cards with date, location, and registration.",
    props: {
      events: [
        { title: "React Conference 2026", date: "Jun 15", time: "9:00 AM - 5:00 PM", location: "San Francisco, CA", price: "$299", category: "Conference", attendees: 1200 },
        { title: "Design Systems Workshop", date: "Jun 22", time: "1:00 PM - 4:00 PM", location: "Virtual", price: "$49", category: "Workshop", attendees: 340 },
        { title: "Hackathon: Build in Public", date: "Jul 8", time: "10:00 AM - 6:00 PM", location: "Austin, TX", price: "Free", category: "Hackathon", attendees: 580 },
      ],
    },
    code: `<EventCards events={[
  { title: "React Conference 2026", date: "Jun 15", time: "9:00 AM - 5:00 PM", location: "San Francisco, CA", price: "$299", category: "Conference", attendees: 1200 },
  { title: "Design Systems Workshop", date: "Jun 22", time: "1:00 PM - 4:00 PM", location: "Virtual", price: "$49", category: "Workshop", attendees: 340 },
  { title: "Hackathon: Build in Public", date: "Jul 8", time: "10:00 AM - 6:00 PM", location: "Austin, TX", price: "Free", category: "Hackathon", attendees: 580 },
]} />`,
    fullWidth: true,
  },
  "team-members": {
    component: dynamic(() => import("@/components/blocks/team-members").then((m) => m.TeamMembers), { ssr: false }),
    title: "Team Members",
    desc: "Team member roster with status badges and invite button.",
    props: {
      members: [
        { name: "Alice Johnson", role: "Lead Developer", email: "alice@example.com", status: "active", initials: "AJ" },
        { name: "Bob Smith", role: "Designer", email: "bob@example.com", status: "invited", initials: "BS" },
        { name: "Charlie Brown", role: "Product Manager", email: "charlie@example.com", status: "inactive", initials: "CB" },
      ],
    },
    code: `<TeamMembers members={[
  { name: "Alice Johnson", role: "Lead Developer", email: "alice@example.com", status: "active", initials: "AJ" },
  { name: "Bob Smith", role: "Designer", email: "bob@example.com", status: "invited", initials: "BS" },
  { name: "Charlie Brown", role: "Product Manager", email: "charlie@example.com", status: "inactive", initials: "CB" },
]} />`,
  },
  "activity-feed": {
    component: dynamic(() => import("@/components/blocks/activity-feed").then((m) => m.ActivityFeed), { ssr: false }),
    title: "Activity Feed",
    desc: "Timeline-style activity log with type-based icons.",
    props: {
      items: [
        { action: "Deployed v2.4.1", detail: "Production environment updated", time: "2m ago", type: "deploy" },
        { action: "Sarah joined", detail: "Added to Engineering team", time: "1h ago", type: "member" },
        { action: "Logo uploaded", detail: "brand-assets/logo-v2.svg", time: "3h ago", type: "upload" },
        { action: "Billing settings changed", detail: "Plan upgraded to Pro", time: "1d ago", type: "settings" },
      ],
    },
    code: `<ActivityFeed items={[
  { action: "Deployed v2.4.1", detail: "Production updated", time: "2m ago", type: "deploy" },
  { action: "Sarah joined", detail: "Added to Engineering", time: "1h ago", type: "member" },
  { action: "Logo uploaded", detail: "brand-assets/logo-v2.svg", time: "3h ago", type: "upload" },
]} />`,
  },
  "notification-list": {
    component: dynamic(() => import("@/components/blocks/notification-list").then((m) => m.NotificationList), { ssr: false }),
    title: "Notification List",
    desc: "Notification list with read/unread states and types.",
    props: {
      items: [
        { title: "Critical: CPU threshold exceeded", description: "Server us-east-1 reached 94% utilization", time: "2m ago", read: false, type: "alert" },
        { title: "PR #342 merged", description: "feat: add team management API", time: "1h ago", read: false, type: "pr" },
        { title: "New comment on your PR", description: "Alex: Looks good, just fix the type here", time: "3h ago", read: true, type: "message" },
        { title: "Project received a star", description: "rkives-ui-kit starred by @devmike", time: "1d ago", read: true, type: "star" },
      ],
    },
    code: `<NotificationList items={[
  { title: "CPU threshold exceeded", description: "94% utilization", time: "2m ago", read: false, type: "alert" },
  { title: "PR #342 merged", description: "feat: team management API", time: "1h ago", read: false, type: "pr" },
  { title: "New comment on your PR", description: "Alex commented", time: "3h ago", read: true, type: "message" },
]} />`,
  },
  "feature-grid": {
    component: dynamic(() => import("@/components/blocks/feature-grid").then((m) => m.FeatureGrid), { ssr: false }),
    title: "Feature Grid",
    desc: "Responsive feature grid cards with icons and descriptions.",
    props: {
      features: [
        { icon: "bolt", title: "Lightning Fast", description: "Optimized components for minimal bundle size and instant rendering." },
        { icon: "shield", title: "Type Safe", description: "Full TypeScript support with strict types for every component." },
        { icon: "zap", title: "Zero Config", description: "Drop in components and go. No complex setup or configuration." },
        { icon: "globe", title: "Accessible", description: "Built with ARIA patterns, keyboard navigation, and screen reader support." },
        { icon: "lock", title: "Secure", description: "Industry-standard auth patterns with Supabase and Next.js." },
        { icon: "analytics", title: "Trackable", description: "Built-in analytics hooks ready for PostHog, Plausible, or custom." },
      ],
    },
    code: `<FeatureGrid features={[
  { icon: "bolt", title: "Lightning Fast", description: "Optimized components for minimal bundle size." },
  { icon: "shield", title: "Type Safe", description: "Full TypeScript support." },
]} />`,
    fullWidth: true,
  },
  "faq-section": {
    component: dynamic(() => import("@/components/blocks/faq-section").then((m) => m.FAQSection), { ssr: false }),
    title: "FAQ Section",
    desc: "Collapsible accordion FAQ with expand/collapse interaction.",
    props: {
      items: [
        { question: "How do I install rkives UI components?", answer: "Run npx shadcn@latest add https://rkives.rkingg.com/r/button to install individual components, or use /r/all to install the entire library at once." },
        { question: "Can I customize the styling?", answer: "Yes. All components use CSS variables and Tailwind classes. Override them in your globals.css or pass custom className props." },
        { question: "Do components work with the app directory?", answer: "Yes. All components are built for Next.js 14+ App Router and use 'use client' directives where needed." },
        { question: "Is there a dashboard template included?", answer: "Yes. Clone the repo and copy app/dashboard/ and components/dashboard/ into your project." },
      ],
    },
    code: `<FAQSection items={[
  { question: "How do I install components?", answer: "Run npx shadcn@latest add ..." },
  { question: "Can I customize styling?", answer: "Yes, via CSS variables and className props." },
]} />`,
    fullWidth: true,
  },
  "contact-form": {
    component: dynamic(() => import("@/components/blocks/contact-form").then((m) => m.ContactForm), { ssr: false }),
    title: "Contact Form",
    desc: "Contact form with name, email, message fields and success state.",
    props: {
      title: "Get in touch",
      description: "We'd love to hear from you.",
    },
    code: `<ContactForm
  title="Get in touch"
  description="We'd love to hear from you."
/>`,
  },
  "analytics-card": {
    component: dynamic(() => import("@/components/blocks/analytics-card").then((m) => m.AnalyticsCard), { ssr: false }),
    title: "Analytics Card",
    desc: "KPI metrics card with trend indicators and type icons.",
    props: {
      metrics: [
        { label: "Page Views", value: "48,295", change: "+12.3%", trend: "up", icon: "views" },
        { label: "Click Rate", value: "3.42%", change: "+0.8%", trend: "up", icon: "clicks" },
        { label: "Avg. Session", value: "4m 12s", change: "-2.1%", trend: "down", icon: "duration" },
        { label: "Active Users", value: "1,240", change: "+18.5%", trend: "up", icon: "users" },
      ],
    },
    code: `<AnalyticsCard metrics={[
  { label: "Page Views", value: "48,295", change: "+12.3%", trend: "up", icon: "views" },
  { label: "Click Rate", value: "3.42%", change: "+0.8%", trend: "up", icon: "clicks" },
  { label: "Avg. Session", value: "4m 12s", change: "-2.1%", trend: "down", icon: "duration" },
]} />`,
  },
  "invoice-table": {
    component: dynamic(() => import("@/components/blocks/invoice-table").then((m) => m.InvoiceTable), { ssr: false }),
    title: "Invoice Table",
    desc: "Invoice listing with status badges, dates, and download action.",
    props: {
      invoices: [
        { id: "INV-001", date: "Jun 1, 2026", amount: "$299.00", status: "paid", description: "Pro Plan - Annual" },
        { id: "INV-002", date: "May 1, 2026", amount: "$299.00", status: "paid", description: "Pro Plan - Annual" },
        { id: "INV-003", date: "Apr 1, 2026", amount: "$299.00", status: "overdue", description: "Pro Plan - Annual" },
        { id: "INV-004", date: "Mar 1, 2026", amount: "$49.00", status: "cancelled", description: "Starter Plan - Monthly" },
      ],
    },
    code: `<InvoiceTable invoices={[
  { id: "INV-001", date: "Jun 1, 2026", amount: "$299.00", status: "paid" },
  { id: "INV-002", date: "May 1, 2026", amount: "$299.00", status: "paid" },
  { id: "INV-003", date: "Apr 1, 2026", amount: "$299.00", status: "overdue" },
]} />`,
    fullWidth: true,
  },
  "settings-page": {
    component: dynamic(() => import("@/components/blocks/settings-page").then((m) => m.SettingsPage), { ssr: false }),
    title: "Settings Page",
    desc: "Tabbed settings card with General, Notifications, Security, and Appearance sections.",
    code: `<SettingsPage />`,
    fullWidth: true,
  },
  "api-keys": {
    component: dynamic(() => import("@/components/blocks/api-keys").then((m) => m.APIKeys), { ssr: false }),
    title: "API Keys",
    desc: "API key management with visibility toggle, copy, revoke, and create actions.",
    props: {
      keys: [
        { label: "Production", key: "sk_prod_2xK8mN4pQ7rT9vW1yC3bF5hJ", created: "Jun 15, 2026", lastUsed: "2 min ago", status: "active" },
        { label: "Development", key: "sk_dev_8aB2cD4eF6gH0iJ1kL3mN5oP", created: "Jun 10, 2026", lastUsed: "1 hour ago", status: "active" },
        { label: "Staging", key: "sk_stg_9rS7tU2vW4xY6zA8bC0dE3fG", created: "May 20, 2026", lastUsed: "3 days ago", status: "expired" },
      ],
    },
    code: `<APIKeys keys={[
  { label: "Production", key: "sk_prod_...", status: "active" },
  { label: "Development", key: "sk_dev_...", status: "active" },
]} />`,
    fullWidth: true,
  },
  "onboarding-wizard": {
    component: dynamic(() => import("@/components/blocks/onboarding-wizard").then((m) => m.OnboardingWizard), { ssr: false }),
    title: "Onboarding Wizard",
    desc: "Multi-step onboarding flow with profile setup, team invite, and plan selection.",
    code: `<OnboardingWizard />`,
  },
  "multi-step-form": {
    component: dynamic(() => import("@/components/blocks/multi-step-form").then((m) => m.MultiStepForm), { ssr: false }),
    title: "Multi-step Form",
    desc: "Three-step checkout form with info, payment, and confirmation stages.",
    code: `<MultiStepForm />`,
  },
  "billing-page": {
    component: dynamic(() => import("@/components/blocks/billing-page").then((m) => m.BillingPage), { ssr: false }),
    title: "Billing Page",
    desc: "Billing overview with current plan, payment method, and recent invoices.",
    code: `<BillingPage />`,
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
          <FadeIn>
            {block.props ? <Component {...block.props} /> : <Component />}
          </FadeIn>
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <FadeIn delay={0.1}>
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
        </FadeIn>
      </div>
    </div>
  )
}
