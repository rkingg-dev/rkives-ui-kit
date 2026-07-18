"use client"

import { useMemo, useState } from "react"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { AlertTriangle, BarChart3, Box, CheckCircle2, ChevronDown, ChevronRight, Clock, Columns3, Copy, DollarSign, Eye, EyeOff, FileUp, Folder, Grid3X3, HardDrive, Home, Inbox, Info, LayoutDashboard, List, MoreVertical, Plus, RotateCcw, Search, Settings, ShoppingCart, SortAsc, Users, X } from "lucide-react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from "recharts"
import type { DateRange } from "react-day-picker"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { InputGroup } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toaster } from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { EmptyState } from "@/components/ui/empty-state"
import { Rating } from "@/components/ui/rating"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger, ContextMenuSeparator, ContextMenuLabel } from "@/components/ui/context-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Stepper } from "@/components/ui/stepper"
import { Timeline } from "@/components/ui/timeline"
import { Sidebar, SidebarHeader, SidebarNav, SidebarGroup, SidebarItem, SidebarFooter } from "@/components/ui/sidebar"
import { ExtendedSidebar, ExtendedSidebarHeader, ExtendedSidebarContent, ExtendedSidebarGroup, ExtendedSidebarItem } from "@/components/ui/extended-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

const meta: Record<string, { title: string; desc: string }> = {
  accordion: { title: "Accordion", desc: "Stacked sections for progressive disclosure." },
  "alert-dialog": { title: "Alert Dialog", desc: "Confirmation modal for irreversible actions." },
  alert: { title: "Alert", desc: "Inline notice with compact title and body text." },
  avatar: { title: "Avatar", desc: "User identity marker with fallback initials." },
  badge: { title: "Badge", desc: "Small status labels with metadata typography." },
  button: { title: "Button", desc: "Compact actions with orange primary styling." },
  calendar: { title: "Calendar", desc: "Date picker surface for scheduling workflows." },
  "date-picker": { title: "Date Picker", desc: "Calendar popover for selecting a single date." },
  "time-picker": { title: "Time Picker", desc: "Compact time fields for hour, minute, and second values." },
  "date-time-picker": { title: "Date Time Picker", desc: "Single date-time and range date-time controls." },
  card: { title: "Card", desc: "Bordered panels for grouped information." },
  checkbox: { title: "Checkbox", desc: "Binary selection control." },
  collapsible: { title: "Collapsible", desc: "Expandable content region." },
  command: { title: "Command", desc: "Keyboard-first command and search palette." },
  "data-table": { title: "Data Table", desc: "Structured rows with compact metadata headers." },
  charts: { title: "Charts", desc: "Dashboard data visualizations for product and usage screens." },
  "donut-chart": { title: "Donut Chart", desc: "Part-to-whole metrics for usage breakdowns." },
  "vertical-bar-chart": { title: "Vertical Bar Chart", desc: "Compare volumes across time buckets." },
  "horizontal-bar-chart": { title: "Horizontal Bar Chart", desc: "Rank categories with long labels." },
  "area-chart": { title: "Area Chart", desc: "Show trends over time with compact axes." },
  dialog: { title: "Dialog", desc: "Focused modal task surface." },
  "dropdown-menu": { title: "Dropdown Menu", desc: "Action menu with compact rows." },
  input: { title: "Input", desc: "Single-line text field with tight height." },
  "input-group": { title: "Input Group", desc: "Connected controls for search and actions." },
  "tags-input": { title: "Tags Input", desc: "Multi-value text field with removable token chips." },
  "file-upload": { title: "File Upload", desc: "Single-file dropzone with limit messaging." },
  "multi-file-upload": { title: "Multi File Upload", desc: "Dropzone plus upload queue rows with progress." },
  label: { title: "Label", desc: "Form labels with compact text sizing." },
  popover: { title: "Popover", desc: "Anchored floating content." },
  pagination: { title: "Pagination", desc: "Compact page navigation for tables and long lists." },
  progress: { title: "Progress", desc: "Linear completion indicator." },
  "radio-group": { title: "Radio Group", desc: "Mutually exclusive options." },
  "scroll-area": { title: "Scroll Area", desc: "Constrained scrollable content." },
  select: { title: "Select", desc: "Dropdown selection field." },
  separator: { title: "Separator", desc: "Subtle divider line." },
  sheet: { title: "Sheet", desc: "Slide-in side panel for contextual tasks." },
  skeleton: { title: "Skeleton", desc: "Loading placeholders." },
  spinner: { title: "Spinner", desc: "Compact activity indicator for pending agent and data states." },
  slider: { title: "Slider", desc: "Range input for numeric settings." },
  switch: { title: "Switch", desc: "On/off setting control." },
  table: { title: "Table", desc: "Native table with metadata column headings." },
  tabs: { title: "Tabs", desc: "Compact horizontal page sections." },
  textarea: { title: "Textarea", desc: "Multi-line text input." },
  toast: { title: "Toast", desc: "Temporary feedback notification." },
  toggle: { title: "Toggle", desc: "Pressed/unpressed button state." },
  tooltip: { title: "Tooltip", desc: "Small contextual helper text." },
  breadcrumb: { title: "Breadcrumb", desc: "Navigation breadcrumb with links and chevron separator." },
  "empty-state": { title: "Empty State", desc: "No-data placeholder with icon, title, description, and action." },
  rating: { title: "Rating", desc: "Star rating with hover preview and click-to-rate." },
  "context-menu": { title: "Context Menu", desc: "Right-click context menu with items, checkboxes, and submenus." },
  "hover-card": { title: "Hover Card", desc: "Rich hover preview panel anchored to a trigger element." },
  stepper: { title: "Stepper", desc: "Multi-step progress indicator with labels and states." },
  timeline: { title: "Timeline", desc: "Vertical timeline with dots, lines, and timestamps." },
  sidebar: { title: "Sidebar", desc: "Collapsible navigation sidebar with groups, items, and footer." },
  "extended-sidebar": { title: "Extended Sidebar", desc: "Secondary panel that slides out for sub-navigation." },
}

const titleCase = (value: string) =>
  value.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" ")

const pad2 = (value: number | string) => String(value).padStart(2, "0")

const formatDateLabel = (date?: Date) =>
  date
    ? new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(date)
    : "Pick date"

const formatDateTimeLabel = (date?: Date, time?: TimeParts) =>
  date && time ? `${formatDateLabel(date)}, ${time.hour}:${time.minute}:${time.second}` : "Pick date and time"

type TimeParts = {
  hour: string
  minute: string
  second: string
}

function normalizeTimePart(value: string, max: number) {
  const digits = value.replace(/\D/g, "").slice(0, 2)
  if (!digits) return "00"
  return pad2(Math.min(Number(digits), max))
}

const fullWidthExamples = new Set([
  "data-table",
  "charts",
  "donut-chart",
  "vertical-bar-chart",
  "horizontal-bar-chart",
  "area-chart",
  "dialog",
  "alert-dialog",
  "sheet",
  "pagination",
  "tags-input",
  "file-upload",
  "multi-file-upload",
  "date-picker",
  "time-picker",
  "date-time-picker",
  "spinner",
  "empty-state",
  "context-menu",
  "hover-card",
  "stepper",
  "timeline",
  "sidebar",
  "extended-sidebar",
])



export default function ComponentDetailPage() {
  const params = useParams<{ component: string }>()
  const slug = params.component
  const info = meta[slug] ?? { title: titleCase(slug), desc: "Reusable dashboard component." }
  const fullWidth = fullWidthExamples.has(slug)

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-8">{info.title}</h1>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{info.desc}</p>
      </div>

      <section className="overflow-visible rounded-md border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Example</p>
          <ThemeToggle variant="plain" className="h-7 w-7" />
        </div>
        <div className={fullWidth ? "p-6" : "flex min-h-56 items-center justify-center p-6"}>
          <ComponentPreview slug={slug} />
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Typography</CardTitle>
            <CardDescription>Compact dashboard density for this kit.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Spec label="Section label" value="11px / mono / uppercase" />
            <Spec label="Body label" value="13px / medium" />
            <Spec label="Nav item" value="13px / 30px row" />
            <Spec label="Column heading" value="11px / mono / tracked" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Import</CardTitle>
            <CardDescription>Copy-paste path.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <code className="block rounded-md border border-border bg-secondary p-3 font-mono text-xs leading-5 text-muted-foreground">
              {`import { ${info.title.replace(/\s/g, "")} } from "@/components/ui/${slug}"`}
            </code>
            <p className="font-mono text-[11px] text-muted-foreground">
              or add via CLI —{" "}
              <code className="text-accent">npx shadcn@latest add https://rkives.rkingg.com/r/{slug}</code>
            </p>
          </CardContent>
        </Card>
      </div>
      <Toaster />
    </div>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-2 last:border-0 last:pb-0">
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className="font-mono text-[11px] uppercase tracking-wider text-foreground">{value}</span>
    </div>
  )
}

function CardScenario() {
  const bars = [28, 44, 36, 58, 72, 64, 86, 78]

  return (
    <div className="grid w-full gap-3 md:grid-cols-3">
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardDescription>Total revenue</CardDescription>
            <CardTitle className="mt-4 font-mono text-2xl">$48,295</CardTitle>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-accent">
            <DollarSign className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex h-10 items-end gap-1">
            {bars.map((height, index) => (
              <span
                key={index}
                className="w-full rounded-t-sm bg-accent/70"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <p className="mt-3 font-mono text-[11px] text-success">+14.5% vs last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardDescription>Project access</CardDescription>
            <CardTitle className="mt-4">3 members</CardTitle>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-accent">
            <Users className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent className="text-[13px] leading-5 text-muted-foreground">
          Owner, admin, and developer roles have active access.
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardDescription>Storage</CardDescription>
            <CardTitle className="mt-4">14%</CardTitle>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-accent">
            <HardDrive className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={14} />
          <p className="text-[13px] text-muted-foreground">12 MB used from the included quota.</p>
        </CardContent>
      </Card>
    </div>
  )
}

function CreateProjectScenario() {
  const [showAdvanced, setShowAdvanced] = useState(false)

  return (
    <div className="flex justify-center py-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button><Plus className="h-4 w-4" /> New project</Button>
        </DialogTrigger>
        <DialogContent className="flex w-[min(calc(100vw-2rem),820px)] max-h-[calc(100vh-2rem)] flex-col">
          <DialogHeader className="shrink-0 border-b border-border px-5 py-4 pr-12">
            <DialogTitle>Create workspace</DialogTitle>
            <DialogDescription>
              Configure a reusable app environment with repository links, region settings, and access defaults.
            </DialogDescription>
          </DialogHeader>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <FormRow label="Organization">
              <Select defaultValue="rk">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rk">rkingg workspace</SelectItem>
                  <SelectItem value="web">rkingg.com projects</SelectItem>
                </SelectContent>
              </Select>
            </FormRow>

            <FormRow label="Repository">
              <div className="space-y-3">
                <Select defaultValue="none">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Choose repository</SelectItem>
                    <SelectItem value="dashboard">rkingg/rkives-dashboard</SelectItem>
                    <SelectItem value="api">rkingg/rkingg-api</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm leading-5 text-muted-foreground">
                  Link source control when this workspace should track schema, settings, or deployment changes from a repository.
                  <span className="ml-1 underline underline-offset-4">View setup notes.</span>
                </p>
              </div>
            </FormRow>

            <FormRow label="Workspace name">
              <Input placeholder="Workspace name" />
            </FormRow>

            <FormRow label="Admin secret">
              <PasswordInputScenario compact />
            </FormRow>

            <FormRow label="Region">
              <div className="space-y-3">
                <Select defaultValue="asia">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asia">Asia-Pacific</SelectItem>
                    <SelectItem value="tokyo">Northeast Asia</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm leading-5 text-muted-foreground">Pick the region closest to the primary team and customer traffic.</p>
              </div>
            </FormRow>

            <FormRow label="Access defaults">
              <div className="space-y-5">
                <label className="flex items-start gap-3">
                  <Checkbox defaultChecked />
                  <span>
                    <span className="block text-sm font-medium">Enable public API</span>
                    <span className="text-sm leading-5 text-muted-foreground">Create a default endpoint for client-side integrations.</span>
                  </span>
                </label>
                <label className="flex items-start gap-3">
                  <Checkbox defaultChecked />
                  <span>
                    <span className="block text-sm font-medium">Sync new resources</span>
                    <span className="text-sm leading-5 text-muted-foreground">Keep generated records available to approved app roles.</span>
                  </span>
                </label>
                <label className="flex items-start gap-3">
                  <Checkbox />
                  <span>
                    <span className="block text-sm font-medium">Require manual approvals</span>
                    <span className="text-sm leading-5 text-muted-foreground">Route sensitive changes through a review step before release.</span>
                  </span>
                </label>
              </div>
            </FormRow>

            <div className="border-t border-border px-5 py-4">
              <button
                onClick={() => setShowAdvanced((value) => !value)}
                className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Advanced configuration
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showAdvanced ? "rotate-180" : ""}`} />
              </button>
              {showAdvanced && (
                <div className="mt-4 grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
                  <Label className="pt-2 text-sm">Storage mode</Label>
                  <RadioGroup defaultValue="standard" className="overflow-hidden rounded-md border border-border">
                    <RadioRow value="standard" title="Standard" desc="Balanced defaults for production dashboards." />
                    <RadioRow value="isolated" title="Isolated" desc="Stricter boundaries for experiments and previews." />
                  </RadioGroup>
                </div>
              )}
            </div>
          </div>

          <DialogFooter className="shrink-0 border-t border-border px-5 py-3">
            <Button variant="secondary">Cancel</Button>
            <Button>Create workspace</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function FormRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-b border-border px-5 py-4 md:grid-cols-[220px_minmax(0,1fr)]">
      <Label className="pt-2 text-sm">{label}</Label>
      <div>{children}</div>
    </div>
  )
}

function DangerZoneScenario() {
  return (
    <div className="rounded-md border border-red-950/60 bg-red-950/20 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-foreground">Deleting this project will remove its database</p>
          <p className="mt-1 text-sm text-muted-foreground">Make sure you have exported backups before continuing.</p>
        </div>
        <Button variant="destructive">Delete project</Button>
      </div>
    </div>
  )
}

function AlertDialogScenario() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <DangerZoneScenario />
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Open confirmation</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this project?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete rkives dashboard and all related records. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="px-4 py-4">
            <div className="rounded-md border border-border bg-secondary px-3 py-2 font-mono text-xs text-muted-foreground">
              rkives dashboard
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="border-destructive bg-destructive text-destructive-foreground hover:border-red-700 hover:bg-red-700">Delete project</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function ProjectDataTableScenario() {
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "paused">("all")
  const [sortBy, setSortBy] = useState<"name" | "created">("name")
  const [view, setView] = useState<"list" | "grid">("list")
  const projects = [
    { name: "rkives dashboard", ref: "rkg_prod_82a1", repo: "rkingg/rkives-dashboard", status: "active", compute: "nano", region: "aws | ap-southeast-1", created: "17 Jul 26 02:39" },
    { name: "rkingg.com", ref: "rkg_site_10f4", repo: "rkingg/rkingg.com", status: "active", compute: "micro", region: "aws | us-east-1", created: "12 Jul 26 11:08" },
    { name: "portfolio lab", ref: "rkg_lab_33c9", repo: "rkingg/portfolio-lab", status: "paused", compute: "nano", region: "aws | ap-northeast-1", created: "01 Jul 26 18:22" },
  ]
  const visibleProjects = projects
    .filter((project) => statusFilter === "all" || project.status === statusFilter)
    .filter((project) => `${project.name} ${project.ref} ${project.repo}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sortBy === "name" ? a.name.localeCompare(b.name) : b.created.localeCompare(a.created))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[280px] flex-1">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-8" placeholder="Search for a project" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">{statusFilter === "all" ? "Status" : statusFilter} <ChevronDown className="h-4 w-4" /></Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 p-0">
            <div className="border-b border-border px-3 py-2 text-sm text-muted-foreground">Filter projects by status</div>
            <div className="space-y-2 p-3">
              {(["active", "paused"] as const).map((status) => (
                <button key={status} onClick={() => setStatusFilter(status)} className="flex w-full items-center gap-2 rounded-sm px-1 py-1 text-sm hover:bg-selection">
                  <Checkbox checked={statusFilter === status} />
                  {status}
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2 border-t border-border p-3"><Button variant="secondary" onClick={() => setStatusFilter("all")}>Clear</Button><Button>Save</Button></div>
          </PopoverContent>
        </Popover>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline"><SortAsc className="h-4 w-4" /> Sorted by {sortBy}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuItem onSelect={() => setSortBy("name")}>Sort by name</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setSortBy("created")}>Sort by creation date</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => setSortBy("name")}>Ascending</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setSortBy("created")}>Newest first</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="ml-auto flex gap-2">
          <Button variant={view === "grid" ? "secondary" : "ghost"} aria-label="Grid view" onClick={() => setView("grid")}><Grid3X3 className="h-4 w-4" /></Button>
          <Button variant={view === "list" ? "secondary" : "ghost"} aria-label="List view" onClick={() => setView("list")}><List className="h-4 w-4" /></Button>
          <Button><Plus className="h-4 w-4" /> New project</Button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid gap-3 md:grid-cols-3">
          {visibleProjects.map((project) => (
            <Card key={project.ref}>
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription className="font-mono">{project.ref}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Badge variant={project.status === "active" ? "success" : "outline"}>{project.status}</Badge>
                <div className="text-[13px] text-muted-foreground">{project.region}</div>
                <Badge variant="outline" className="rounded-md">{project.repo}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Compute</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Created</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleProjects.map((project) => (
              <TableRow key={project.ref}>
                <TableCell>
                  <div className="space-y-1.5">
                    <p className="font-medium">{project.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{project.ref}</p>
                    <Badge variant="outline" className="rounded-md">{project.repo}</Badge>
                  </div>
                </TableCell>
                <TableCell><Badge variant={project.status === "active" ? "success" : "outline"}>{project.status}</Badge></TableCell>
                <TableCell><Badge variant="outline" className="font-mono uppercase tracking-wider">{project.compute}</Badge></TableCell>
                <TableCell className="text-muted-foreground">{project.region}</TableCell>
                <TableCell className="font-mono text-muted-foreground">{project.created}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="secondary" aria-label="Row actions"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end"><DropdownMenuItem><Settings className="mr-2 h-4 w-4" /> Settings</DropdownMenuItem><DropdownMenuItem><Copy className="mr-2 h-4 w-4" /> Copy ref</DropdownMenuItem></DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <PaginationControls currentPage={1} totalPages={4} summary={`Showing ${visibleProjects.length ? 1 : 0} to ${visibleProjects.length} of 12 projects`} />
      </div>
      )}
    </div>
  )
}

function PaginationControls({
  currentPage = 1,
  totalPages = 4,
  summary = "Showing 1 to 10 of 42 items",
}: {
  currentPage?: number
  totalPages?: number
  summary?: string
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13px] text-muted-foreground">{summary}</p>
      <div className="flex items-center gap-1.5">
        <Button variant="secondary" size="sm" disabled>Previous</Button>
        {pages.map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? "default" : "secondary"}
            size="sm"
            className="w-7 px-0"
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </Button>
        ))}
        <Button variant="secondary" size="sm">Next</Button>
      </div>
    </div>
  )
}

function PaginationScenario() {
  return (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-md border border-border bg-card">
      <div className="grid grid-cols-[1fr_120px_120px] border-b border-border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
        <span>Item</span>
        <span>Status</span>
        <span>Updated</span>
      </div>
      {["rkives dashboard", "rkingg.com", "design system"].map((item, index) => (
        <div key={item} className="grid grid-cols-[1fr_120px_120px] border-b border-border px-4 py-3 text-sm last:border-b-0">
          <span className="font-medium">{item}</span>
          <span className="text-muted-foreground">{index === 2 ? "queued" : "active"}</span>
          <span className="font-mono text-muted-foreground">{index + 2}h ago</span>
        </div>
      ))}
      <PaginationControls currentPage={2} totalPages={5} summary="Showing 11 to 20 of 48 items" />
    </div>
  )
}

function TagsInputScenario() {
  const [tags, setTags] = useState(["dashboard", "billing", "analytics"])
  const [value, setValue] = useState("")

  const addTag = () => {
    const next = value.trim().replace(/,$/, "")
    if (!next || tags.includes(next)) return
    setTags((current) => [...current, next])
    setValue("")
  }

  const removeTag = (tag: string) => {
    setTags((current) => current.filter((item) => item !== tag))
  }

  return (
    <div className="mx-auto w-full max-w-xl space-y-2">
      <Label>Tags</Label>
      <div className="flex min-h-8 flex-wrap items-center gap-1.5 rounded-md border border-border-control bg-secondary px-2 py-1 transition-[border-color,box-shadow,background-color] duration-150 focus-within:border-strong focus-within:ring-1 focus-within:ring-ring">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex h-6 items-center gap-1 rounded-md border border-border bg-card px-2 text-[12px] text-foreground"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="rounded-sm text-muted-foreground transition-colors hover:text-foreground"
              aria-label={`Remove ${tag}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onBlur={addTag}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault()
              addTag()
            }
            if (event.key === "Backspace" && !value && tags.length) {
              removeTag(tags[tags.length - 1])
            }
          }}
          placeholder={tags.length ? "Add tag..." : "Type a tag..."}
          className="h-6 min-w-28 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
        />
      </div>
      <p className="text-[13px] text-muted-foreground">Press Enter or comma to add a tag. Backspace removes the last tag when empty.</p>
    </div>
  )
}

function PasswordInputScenario({ compact = false }: { compact?: boolean }) {
  const [password, setPassword] = useState("rkives-7nQ2-xP9")
  const [visible, setVisible] = useState(false)
  const strength = Math.min(100, password.length * 7)

  return (
    <div className={cn("w-full space-y-3", compact ? "" : "mx-auto max-w-md")}>
      {!compact && <Label>Admin secret key</Label>}
      <InputGroup className="w-full">
        <Input
          type={visible ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Create admin secret"
          className="font-mono"
        />
        <Button
          variant="secondary"
          aria-label="Generate password"
          onClick={() => setPassword(`rk-${Math.random().toString(36).slice(2, 10)}-key`)}
        >
          Generate
        </Button>
        <Button
          variant="secondary"
          aria-label={visible ? "Hide secret" : "Show secret"}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
        <Button
          variant="secondary"
          aria-label="Copy password"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(password)
            } catch {
              // Clipboard can be blocked in preview or embedded browsers.
            }
          }}
        >
          <Copy className="h-4 w-4" />
        </Button>
      </InputGroup>
      <div className="space-y-1.5">
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${strength}%` }} />
        </div>
        <p className="text-[13px] text-muted-foreground">Use 12+ characters with mixed letters, numbers, and symbols.</p>
      </div>
    </div>
  )
}

function ConfirmPasswordScenario() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmVisible, setConfirmVisible] = useState(false)
  const [password, setPassword] = useState("rkives-strong-password")
  const [confirmPassword, setConfirmPassword] = useState("rkives-strong-password")
  const strength = Math.min(100, password.length * 7)
  const matches = password === confirmPassword

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Create new password</Label>
        <InputGroup className="w-full">
          <Input
            type={passwordVisible ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Create new password"
          />
          <Button
            variant="secondary"
            aria-label="Generate password"
            onClick={() => {
              const nextPassword = `rk-${Math.random().toString(36).slice(2, 10)}-key`
              setPassword(nextPassword)
              setConfirmPassword(nextPassword)
            }}
          >
            Generate
          </Button>
          <Button
            variant="secondary"
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            onClick={() => setPasswordVisible((value) => !value)}
          >
            {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
          <Button
            variant="secondary"
            aria-label="Copy password"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(password)
              } catch {
                // Clipboard can be blocked in preview or embedded browsers.
              }
            }}
          >
            <Copy className="h-4 w-4" />
          </Button>
        </InputGroup>
        <div className="space-y-1.5">
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${strength}%` }} />
          </div>
          <p className="text-[13px] text-muted-foreground">Use 12+ characters with mixed letters, numbers, and symbols.</p>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Confirm password</Label>
        <InputGroup className="w-full">
          <Input
            type={confirmVisible ? "text" : "password"}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirm password"
          />
          <Button
            variant="secondary"
            aria-label={confirmVisible ? "Hide confirmation" : "Show confirmation"}
            onClick={() => setConfirmVisible((value) => !value)}
          >
            {confirmVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </InputGroup>
        <p className={cn("text-[13px]", matches ? "text-emerald-400" : "text-amber-400")}>
          {matches ? "Passwords match." : "Passwords do not match yet."}
        </p>
      </div>
    </div>
  )
}

function CopyOnlyInputScenario() {
  const token = "rkg_live_8f21a9c0"

  return (
    <div className="space-y-2">
      <Label>Reference token</Label>
      <InputGroup className="w-full">
        <Input readOnly value={token} className="font-mono" />
        <Button
          variant="secondary"
          aria-label="Copy token"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(token)
            } catch {
              // Clipboard can be blocked in preview or embedded browsers.
            }
          }}
        >
          <Copy className="h-4 w-4" />
        </Button>
      </InputGroup>
    </div>
  )
}

function InputScenario() {
  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <ConfirmPasswordScenario />
      <CopyOnlyInputScenario />
    </div>
  )
}

function FileUploadScenario() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <button className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-md border border-dashed border-border-control bg-secondary/40 px-6 text-center transition-colors hover:border-strong hover:bg-selection">
        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-md border border-border-control bg-card">
          <FileUp className="h-5 w-5 text-muted-foreground" />
        </span>
        <span className="text-sm font-medium">Upload a file</span>
        <span className="mt-1 text-[13px] text-muted-foreground">Drag and drop or click to browse</span>
        <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">PNG, JPG, PDF up to 5 MB</span>
      </button>
    </div>
  )
}

function MultiFileUploadScenario() {
  const [files, setFiles] = useState([
    { name: "invoice-july.pdf", size: "842 KB", progress: 100 },
    { name: "profile-export.csv", size: "1.4 MB", progress: 72 },
    { name: "usage-chart.png", size: "580 KB", progress: 38 },
  ])

  return (
    <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-md border border-border bg-card">
      <button className="flex min-h-44 w-full flex-col items-center justify-center border-b border-dashed border-border-control bg-secondary/30 px-6 text-center transition-colors hover:bg-selection">
        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-md border border-border-control bg-card">
          <FileUp className="h-5 w-5 text-muted-foreground" />
        </span>
        <span className="text-sm font-medium">Upload files</span>
        <span className="mt-1 text-[13px] text-muted-foreground">Add up to 5 files. Max 10 MB each.</span>
      </button>
      <div className="divide-y divide-border">
        {files.map((file) => (
          <div key={file.name} className="grid gap-3 px-4 py-3 sm:grid-cols-[1fr_160px_32px] sm:items-center">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className="font-mono text-[12px] text-muted-foreground">{file.size}</p>
            </div>
            <div className="space-y-1">
              <Progress value={file.progress} />
              <p className="text-right font-mono text-[11px] text-muted-foreground">{file.progress}%</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-7 px-0"
              aria-label={`Remove ${file.name}`}
              onClick={() => setFiles((current) => current.filter((item) => item.name !== file.name))}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {files.length === 0 && (
          <div className="px-4 py-6 text-center text-[13px] text-muted-foreground">
            No files in the upload queue.
          </div>
        )}
      </div>
    </div>
  )
}

function TimeField({ value }: { value: string }) {
  return (
    <div className="inline-flex h-8 items-center gap-2 rounded-md border border-strong bg-secondary px-2.5 text-[13px] text-foreground">
      <Clock className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="font-mono tracking-[0.12em]">{value}</span>
    </div>
  )
}

function currentTimeParts(): TimeParts {
  const now = new Date()
  return {
    hour: pad2(now.getHours()),
    minute: pad2(now.getMinutes()),
    second: pad2(now.getSeconds()),
  }
}

function TimeInputGroup({
  label,
  value,
  onChange,
  compact = false,
}: {
  label?: string
  value: TimeParts
  onChange: (value: TimeParts) => void
  compact?: boolean
}) {
  const fields = [
    ["hour", "Hour", 23],
    ["minute", "Minute", 59],
    ["second", "Second", 59],
  ] as const

  return (
    <div className="space-y-2">
      {label ? <Label>{label}</Label> : null}
      <div className="grid grid-cols-3 overflow-hidden rounded-md border border-border-control bg-secondary">
        {fields.map(([key, fieldLabel, max], index) => (
          <label key={key} className={cn("block px-2", compact ? "py-1.5" : "py-2", index > 0 && "border-l border-border")}>
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              {fieldLabel}
            </span>
            <input
              aria-label={fieldLabel}
              inputMode="numeric"
              value={value[key]}
              onChange={(event) => onChange({ ...value, [key]: event.target.value.replace(/\D/g, "").slice(0, 2) })}
              onBlur={(event) => onChange({ ...value, [key]: normalizeTimePart(event.target.value, max) })}
              className={cn("w-full bg-transparent font-mono text-foreground outline-none", compact ? "h-6 text-[13px]" : "h-7 text-[15px]")}
            />
          </label>
        ))}
      </div>
    </div>
  )
}

function TimePickerScenario() {
  const [time, setTime] = useState<TimeParts>({ hour: "02", minute: "49", second: "47" })
  const [open, setOpen] = useState(true)

  return (
    <div className="mx-auto w-full max-w-sm space-y-2">
      <div className="space-y-2">
        <Label className="block">Time window</Label>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-8 items-center gap-2 rounded-md border border-border-control bg-secondary px-2.5 text-[13px] transition-colors hover:border-strong hover:bg-selection"
        >
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="font-mono tracking-[0.12em]">{time.hour} : {time.minute} : {time.second}</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>
      {open ? (
        <div className="rounded-md border border-border bg-card p-3 shadow-lg">
          <TimeInputGroup compact value={time} onChange={setTime} />
          <div className="mt-3 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setTime({ hour: "00", minute: "00", second: "00" })}>
              Reset
            </Button>
            <Button onClick={() => setTime(currentTimeParts())}>Now</Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function DatePickerScenario() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 6, 17))
  const [month, setMonth] = useState(new Date(2026, 6, 1))
  const [open, setOpen] = useState(true)
  const handleSelect = (nextDate?: Date) => {
    setDate(nextDate)
    if (nextDate) setMonth(nextDate)
  }
  const selectToday = () => {
    const today = new Date()
    setDate(today)
    setMonth(today)
  }

  return (
    <div className="mx-auto w-full max-w-sm space-y-2">
      <Button variant="secondary" className="w-56 justify-between" onClick={() => setOpen((value) => !value)}>
        {formatDateLabel(date)}
        <ChevronDown className="h-4 w-4" />
      </Button>
      {open ? (
        <div className="w-fit overflow-hidden rounded-md border border-border bg-card shadow-lg">
          <Calendar mode="single" month={month} onMonthChange={setMonth} selected={date} onSelect={handleSelect} className="rounded-md" />
          <div className="flex justify-end gap-2 border-t border-border p-3">
            <Button variant="secondary" onClick={selectToday}>Today</Button>
            <Button onClick={() => setOpen(false)}>Apply</Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function SingleDateTimePicker() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 6, 17))
  const [month, setMonth] = useState(new Date(2026, 6, 1))
  const [time, setTime] = useState<TimeParts>({ hour: "09", minute: "30", second: "00" })
  const selectedLabel = formatDateTimeLabel(date, time)

  const handleSelect = (nextDate?: Date) => {
    setDate(nextDate)
    if (nextDate) setMonth(nextDate)
  }

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card shadow-lg">
      <div className="border-b border-border px-3 py-2">
        <p className="truncate font-mono text-[12px] text-muted-foreground">{selectedLabel}</p>
      </div>
      <div className="border-b border-border p-3">
        <TimeInputGroup compact label="Time" value={time} onChange={setTime} />
      </div>
      <div className="flex justify-center p-3">
        <Calendar mode="single" month={month} onMonthChange={setMonth} selected={date} onSelect={handleSelect} className="rounded-md" />
      </div>
      <div className="flex items-center justify-end gap-2 border-t border-border px-3 py-3">
        <Button variant="secondary" onClick={() => {
          const today = new Date()
          setDate(today)
          setMonth(today)
        }}>
          Today
        </Button>
        <Button>Apply</Button>
      </div>
    </div>
  )
}

function RangeDateTimePicker() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 6, 16),
    to: new Date(2026, 6, 17),
  })
  const [month, setMonth] = useState(new Date(2026, 6, 1))
  const [startTime, setStartTime] = useState<TimeParts>({ hour: "02", minute: "49", second: "47" })
  const [endTime, setEndTime] = useState<TimeParts>({ hour: "03", minute: "15", second: "00" })
  const presets = ["Last 1 hour", "Last 3 hours", "Last 6 hours", "Last 12 hours", "Last 24 hours"]
  const selectedLabel = `${formatDateTimeLabel(range?.from, startTime)} - ${formatDateTimeLabel(range?.to, endTime)}`

  const applyPreset = (preset: string) => {
    const hours = Number(preset.match(/\d+/)?.[0] ?? 1)
    const end = new Date()
    const start = new Date(end.getTime() - hours * 60 * 60 * 1000)
    setRange({ from: start, to: end })
    setMonth(start)
    setStartTime({ hour: pad2(start.getHours()), minute: pad2(start.getMinutes()), second: pad2(start.getSeconds()) })
    setEndTime({ hour: pad2(end.getHours()), minute: pad2(end.getMinutes()), second: pad2(end.getSeconds()) })
  }

  const applyToday = () => {
    const today = new Date()
    setRange({ from: today, to: today })
    setMonth(today)
  }

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card shadow-lg">
      <div className="border-b border-border px-3 py-2">
        <p className="truncate font-mono text-[12px] text-muted-foreground">{selectedLabel}</p>
      </div>
      <div className="grid xl:grid-cols-[220px_minmax(0,1fr)]">
        <div className="border-b border-border p-3 md:border-b-0 md:border-r md:border-border">
          <Input className="mb-3 h-8 text-[13px]" placeholder="e.g. 2h, 30m, 7d" />
          <div className="space-y-1">
            {presets.map((preset) => (
              <button
                key={preset}
                onClick={() => applyPreset(preset)}
                className="flex h-9 w-full items-center rounded-md px-3 text-left text-sm text-muted-foreground transition-colors hover:bg-selection hover:text-foreground"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <div className="grid gap-3 border-b border-border p-3 sm:grid-cols-2">
            <TimeInputGroup compact label="Start time" value={startTime} onChange={setStartTime} />
            <TimeInputGroup compact label="End time" value={endTime} onChange={setEndTime} />
          </div>
          <div className="flex justify-center p-3">
            <Calendar
              mode="range"
              month={month}
              onMonthChange={setMonth}
              selected={range}
              onSelect={setRange}
              className="rounded-md"
            />
          </div>
          <div className="flex items-center justify-end gap-2 border-t border-border px-3 py-3">
            <Button variant="ghost" onClick={() => navigator.clipboard?.writeText(selectedLabel).catch(() => undefined)}>
              Copy range
            </Button>
            <Button
              variant="ghost"
              size="sm"
              aria-label="Reset range"
              onClick={() => {
                setRange({ from: new Date(2026, 6, 16), to: new Date(2026, 6, 17) })
                setStartTime({ hour: "02", minute: "49", second: "47" })
                setEndTime({ hour: "03", minute: "15", second: "00" })
              }}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button variant="secondary" onClick={applyToday}>Today</Button>
            <Button>Apply</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DateTimePickerScenario() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium">Single date and time</p>
        <SingleDateTimePicker />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Date range and time</p>
        <RangeDateTimePicker />
      </div>
    </div>
  )
}

function AlertScenario() {
  return (
    <div className="w-full space-y-3">
      <div className="grid gap-3 lg:grid-cols-2">
        <Alert>
          <Info className="mb-3 h-4 w-4 text-accent-secondary" />
          <AlertTitle>Usage filtered</AlertTitle>
          <AlertDescription>Only the selected workspace data is shown in this view.</AlertDescription>
        </Alert>
        <Alert className="border-emerald-500/35 bg-emerald-500/10">
          <CheckCircle2 className="mb-3 h-4 w-4 text-emerald-400" />
          <AlertTitle>Changes saved</AlertTitle>
          <AlertDescription>Workspace settings were updated successfully.</AlertDescription>
        </Alert>
        <Alert className="border-amber-500/35 bg-amber-500/10">
          <AlertTriangle className="mb-3 h-4 w-4 text-amber-400" />
          <AlertTitle>Quota almost full</AlertTitle>
          <AlertDescription>Storage usage is approaching the current plan limit.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTriangle className="mb-3 h-4 w-4" />
          <AlertTitle>Danger zone</AlertTitle>
          <AlertDescription>This action cannot be undone after confirmation.</AlertDescription>
        </Alert>
      </div>
    </div>
  )
}

function DropdownMenuScenario() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      {([
        ["bottom", "start", "left-4 top-4"],
        ["bottom", "end", "right-4 top-4"],
        ["top", "start", "left-4 bottom-4"],
        ["top", "end", "right-4 bottom-4"],
      ] as const).map(([side, align, position]) => (
        <div key={`${side}-${align}`} className="relative h-44 rounded-md border border-border bg-secondary/40">
          <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="secondary" className={`absolute ${position}`}>{side} {align}</Button></DropdownMenuTrigger>
          <DropdownMenuContent side={side} align={align} className="w-56">
            <DropdownMenuLabel>Project actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem><Settings className="mr-2 h-4 w-4" /> Configure</DropdownMenuItem>
            <DropdownMenuItem><Copy className="mr-2 h-4 w-4" /> Copy reference</DropdownMenuItem>
          </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ))}
    </div>
  )
}

function PopoverScenario() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      {([
        ["bottom", "start", "left-4 top-4"],
        ["bottom", "end", "right-4 top-4"],
        ["top", "start", "left-4 bottom-4"],
        ["top", "end", "right-4 bottom-4"],
      ] as const).map(([side, align, position]) => (
        <div key={`${side}-${align}`} className="relative h-48 rounded-md border border-border bg-secondary/40">
          <Popover>
          <PopoverTrigger asChild><Button variant="secondary" className={`absolute ${position}`}>{side} {align}</Button></PopoverTrigger>
          <PopoverContent side={side} align={align} className="w-64 p-0">
            <div className="border-b border-border px-3 py-2 text-sm font-medium">Project filter</div>
            <div className="space-y-2 p-3">
              <Input placeholder="Find project..." />
              <p className="rounded-sm bg-selection px-2 py-1.5 text-sm">rkives dashboard</p>
              <p className="px-2 py-1.5 text-sm text-muted-foreground">All projects</p>
            </div>
          </PopoverContent>
          </Popover>
        </div>
      ))}
    </div>
  )
}

function TooltipScenario() {
  return (
    <TooltipProvider>
      <div className="flex min-h-40 flex-wrap items-center justify-center gap-3">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild><Button variant="secondary">Tooltip {side}</Button></TooltipTrigger>
            <TooltipContent side={side}>Helpful context on {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

function SheetScenario() {
  return (
    <div className="flex justify-center py-6">
      <Sheet>
        <SheetTrigger asChild><Button>Invite team members</Button></SheetTrigger>
        <SheetContent className="flex flex-col">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle>Invite team members</SheetTitle>
            <SheetDescription>Send invitations and choose the access each new team member receives.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
            <div className="space-y-2">
              <p className="text-sm font-medium">Role</p>
              <RadioGroup defaultValue="developer" className="overflow-hidden rounded-md border border-border">
                <RadioRow value="owner" title="Owner" desc="Full access, including billing and destructive project actions." />
                <RadioRow value="admin" title="Administrator" desc="Manage members, billing, and project settings." />
                <RadioRow value="developer" title="Developer" desc="Manage project content, users, files, and functions." />
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label>Email addresses</Label>
              <Textarea className="min-h-24" placeholder="name@example.com, name2@example.com, ..." />
            </div>
          </div>
          <SheetFooter className="border-t border-border px-5 py-3">
            <SheetClose asChild><Button variant="secondary">Cancel</Button></SheetClose>
            <Button>Send invitation</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}

function EditProfileScenario() {
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-md border border-border bg-card">
      <div className="grid gap-4 border-b border-border px-6 py-5 md:grid-cols-[240px_minmax(0,1fr)]">
        <div>
          <h3 className="text-base font-medium">Edit profile</h3>
          <p className="mt-1 text-sm text-muted-foreground">Public profile and account contact details.</p>
        </div>
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14"><AvatarFallback>RK</AvatarFallback></Avatar>
          <div>
            <p className="text-sm font-medium">r king garcia</p>
            <p className="text-[13px] text-muted-foreground">rkingg.com</p>
          </div>
        </div>
      </div>
      <FormRow label="Full name"><Input defaultValue="r king garcia" /></FormRow>
      <FormRow label="Username"><Input defaultValue="rkingg" /></FormRow>
      <FormRow label="Website"><Input defaultValue="https://rkingg.com" /></FormRow>
      <FormRow label="Bio"><Textarea placeholder="Short profile bio" defaultValue="Building reusable dashboard interfaces and product systems." /></FormRow>
      <div className="flex justify-end gap-2 border-t border-border px-5 py-3">
        <Button variant="secondary">Cancel</Button>
        <Button>Save</Button>
      </div>
    </div>
  )
}

const requestData = [
  { time: "10:00", api: 18, storage: 9 },
  { time: "10:15", api: 24, storage: 14 },
  { time: "10:30", api: 16, storage: 11 },
  { time: "10:45", api: 32, storage: 18 },
  { time: "11:00", api: 28, storage: 22 },
  { time: "11:15", api: 42, storage: 25 },
]

const usageData = [
  { name: "Database", value: 48, color: "var(--accent)" },
  { name: "Storage", value: 24, color: "var(--accent-secondary, #38bdf8)" },
  { name: "Auth", value: 18, color: "#a78bfa" },
  { name: "Realtime", value: 10, color: "#34d399" },
]

const categoryData = [
  { name: "API Gateway", value: 84 },
  { name: "Postgres", value: 61 },
  { name: "Storage", value: 45 },
  { name: "Realtime", value: 28 },
]

function ChartCard({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-1 text-[13px] text-muted-foreground">{desc}</p>
      </div>
      <div className="h-64 p-4">{children}</div>
    </div>
  )
}

function ChartTip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color?: string }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-md border border-border bg-card px-3 py-2 shadow-md">
      {label && <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">{label}</p>}
      <div className="space-y-1">
        {payload.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-[13px]">
            <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
            <span className="text-muted-foreground">{item.name}</span>
            <span className="font-mono text-foreground">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChartsOverview() {
  return (
    <div className="space-y-4">
      <KpiChartGrid />
      <div className="grid gap-4 xl:grid-cols-2">
        <DonutChartScenario />
        <VerticalBarChartScenario />
        <HorizontalBarChartScenario />
        <AreaChartScenario />
      </div>
    </div>
  )
}

function KpiChartGrid() {
  const cards = [
    { label: "Total revenue", value: "$48,295", delta: "+14.5%", dataKey: "api" },
    { label: "Active users", value: "2,847", delta: "+8.2%", dataKey: "storage" },
    { label: "New signups", value: "1,024", delta: "+3.1%", dataKey: "api" },
    { label: "Conversion rate", value: "3.24%", delta: "-0.5%", dataKey: "storage" },
  ] as const

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={card.label}>
          <CardContent className="grid grid-cols-[1fr_96px] gap-3 p-4">
            <div>
              <p className="text-[13px] text-muted-foreground">{card.label}</p>
              <p className="mt-3 font-mono text-xl font-semibold">{card.value}</p>
              <p className={`mt-1 font-mono text-xs ${card.delta.startsWith("-") ? "text-red-400" : "text-emerald-400"}`}>{card.delta} vs last month</p>
            </div>
            <div className="h-20 self-end">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={requestData}>
                  <defs>
                    <linearGradient id={`kpi-fill-${index}`} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey={card.dataKey} stroke="var(--accent)" fill={`url(#kpi-fill-${index})`} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function DonutChartScenario() {
  return (
    <ChartCard title="Usage breakdown" desc="Monthly usage grouped by product area.">
      <div className="grid h-full grid-cols-[180px_minmax(0,1fr)] items-center gap-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={usageData} dataKey="value" nameKey="name" innerRadius={54} outerRadius={78} paddingAngle={3} stroke="var(--card)">
              {usageData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
            </Pie>
            <ChartTooltip content={<ChartTip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="space-y-3">
          {usageData.map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                {item.name}
              </span>
              <span className="font-mono text-sm">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  )
}

function VerticalBarChartScenario() {
  return (
    <ChartCard title="Requests" desc="API and storage requests over the last hour.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={requestData}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
          <ChartTooltip content={<ChartTip />} cursor={{ fill: "var(--selection)" }} />
          <Bar dataKey="api" name="API" fill="var(--accent)" radius={[3, 3, 0, 0]} />
          <Bar dataKey="storage" name="Storage" fill="var(--accent-secondary, #38bdf8)" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

function HorizontalBarChartScenario() {
  return (
    <ChartCard title="Top services" desc="Ranked by successful requests.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={categoryData} layout="vertical" margin={{ left: 18 }}>
          <CartesianGrid stroke="var(--border)" horizontal={false} />
          <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
          <YAxis dataKey="name" type="category" width={92} tickLine={false} axisLine={false} tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
          <ChartTooltip content={<ChartTip />} cursor={{ fill: "var(--selection)" }} />
          <Bar dataKey="value" name="Requests" fill="var(--accent)" radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

function AreaChartScenario() {
  return (
    <ChartCard title="Success rate" desc="Trend line with a subtle filled area.">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={requestData}>
          <defs>
            <linearGradient id="requests-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.35} />
              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--foreground-muted)", fontSize: 11 }} />
          <ChartTooltip content={<ChartTip />} />
          <Area type="monotone" dataKey="api" name="Requests" stroke="var(--accent)" fill="url(#requests-fill)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

function ComponentPreview({ slug }: { slug: string }) {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [open, setOpen] = useState(false)
  const rows = useMemo(() => [
    ["rkives-assets", "public", "12 MB", "active"],
    ["avatars", "private", "4 MB", "active"],
    ["invoices", "public", "Unset", "paused"],
  ], [])

  switch (slug) {
    case "button":
      return <div className="flex flex-wrap gap-2"><Button>Save changes</Button><Button variant="secondary">Cancel</Button><Button variant="outline">Copy</Button><Button variant="ghost">Ghost</Button><Button variant="destructive">Delete</Button></div>
    case "input":
      return <InputScenario />
    case "textarea":
      return <div className="max-w-md space-y-2"><Label>Message</Label><Textarea placeholder="Add deployment notes..." /></div>
    case "input-group":
      return <InputGroup className="max-w-md"><Input placeholder="Search integrations..." /><Button variant="secondary"><Search className="h-4 w-4" /> Search</Button></InputGroup>
    case "tags-input":
      return <TagsInputScenario />
    case "file-upload":
      return <FileUploadScenario />
    case "multi-file-upload":
      return <MultiFileUploadScenario />
    case "label":
      return <div className="space-y-2"><Label>Project name</Label><Input className="max-w-md" defaultValue="rkives dashboard" /></div>
    case "checkbox":
      return <div className="space-y-4">{["Enable Data API", "Expose new tables", "Enable automatic RLS"].map((item, i) => <label key={item} className="flex items-start gap-3 text-sm"><Checkbox defaultChecked={i < 2} /><span><span className="block font-medium">{item}</span><span className="text-[13px] text-muted-foreground">Recommended for dashboard workflows.</span></span></label>)}</div>
    case "radio-group":
      return <RadioGroup defaultValue="developer" className="max-w-xl overflow-hidden rounded-md border border-border"><RadioRow value="owner" title="Owner" desc="Full access including billing and project deletion." /><RadioRow value="developer" title="Developer" desc="Manage project content, users, files, and functions." /><RadioRow value="viewer" title="Viewer" desc="Read-only access to resources and logs." /></RadioGroup>
    case "switch":
      return <div className="max-w-md space-y-4"><SwitchRow title="Email notifications" /><SwitchRow title="Security alerts" /><SwitchRow title="Weekly reports" /></div>
    case "select":
      return <Select defaultValue="asia"><SelectTrigger className="max-w-md"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="asia">Asia-Pacific</SelectItem><SelectItem value="us">US East</SelectItem><SelectItem value="eu">Europe West</SelectItem></SelectContent></Select>
    case "slider":
      return <div className="max-w-md space-y-3"><Label>Compute size</Label><Slider defaultValue={[40]} max={100} /></div>
    case "card":
      return <CardScenario />
    case "table":
      return <DemoTable rows={rows} />
    case "data-table":
      return <ProjectDataTableScenario />
    case "pagination":
      return <PaginationScenario />
    case "charts":
      return <ChartsOverview />
    case "donut-chart":
      return <DonutChartScenario />
    case "vertical-bar-chart":
      return <VerticalBarChartScenario />
    case "horizontal-bar-chart":
      return <HorizontalBarChartScenario />
    case "area-chart":
      return <AreaChartScenario />
    case "badge":
      return <div className="flex flex-wrap gap-2"><Badge>official</Badge><Badge variant="outline">public</Badge><Badge variant="warning">beta</Badge><Badge variant="success">paid</Badge><Badge variant="destructive">error</Badge><Badge className="font-mono uppercase tracking-wider">nano</Badge></div>
    case "dialog":
      return <CreateProjectScenario />
    case "alert-dialog":
      return <AlertDialogScenario />
    case "dropdown-menu":
      return <DropdownMenuScenario />
    case "popover":
      return <PopoverScenario />
    case "tooltip":
      return <TooltipScenario />
    case "command":
      return <Command className="max-w-xl rounded-md border border-border"><CommandInput placeholder="Run a command or search..." /><CommandList><CommandEmpty>No results.</CommandEmpty><CommandGroup heading="Shortcuts"><CommandItem>Search buckets<CommandShortcut>⇧F</CommandShortcut></CommandItem><CommandItem>Create new bucket<CommandShortcut>⇧N</CommandShortcut></CommandItem></CommandGroup></CommandList></Command>
    case "calendar":
      return <Calendar mode="single" selected={date} onSelect={setDate} className="w-fit rounded-md border border-border" />
    case "date-picker":
      return <DatePickerScenario />
    case "time-picker":
      return <TimePickerScenario />
    case "date-time-picker":
      return <DateTimePickerScenario />
    case "tabs":
      return <Tabs defaultValue="buckets" className="w-[min(100%,560px)]"><TabsList><TabsTrigger value="buckets">Buckets</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger><TabsTrigger value="policies">Policies</TabsTrigger></TabsList><div className="mt-4 min-h-32 rounded-md border border-border"><TabsContent value="buckets" className="m-0"><DemoTable rows={rows.slice(0, 1)} /></TabsContent><TabsContent value="settings" className="m-0 p-4"><p className="text-sm text-muted-foreground">Storage settings appear here.</p></TabsContent><TabsContent value="policies" className="m-0 p-4"><p className="text-sm text-muted-foreground">Access policies appear here.</p></TabsContent></div></Tabs>
    case "accordion":
      return <Accordion type="single" collapsible className="w-[min(100%,560px)]"><AccordionItem value="one"><AccordionTrigger>Database settings</AccordionTrigger><AccordionContent>Connection pooling, backups, and compute settings.</AccordionContent></AccordionItem><AccordionItem value="two"><AccordionTrigger>API settings</AccordionTrigger><AccordionContent>REST and realtime API options.</AccordionContent></AccordionItem></Accordion>
    case "collapsible":
      return <Collapsible open={open} onOpenChange={setOpen} className="w-[min(100%,560px)] overflow-hidden rounded-md border border-border"><CollapsibleTrigger asChild><button className="flex h-10 w-full items-center justify-between px-4 text-sm font-medium">Advanced configuration <ChevronRight className="h-4 w-4" /></button></CollapsibleTrigger><CollapsibleContent className="min-h-20 border-t border-border p-4 text-sm text-muted-foreground">These settings cannot be changed after project creation.</CollapsibleContent></Collapsible>
    case "sheet":
      return <SheetScenario />
    case "alert":
      return <AlertScenario />
    case "avatar":
      return <div className="flex items-center gap-3"><Avatar><AvatarFallback>RK</AvatarFallback></Avatar><div><p className="text-sm font-medium">rkingg-dev</p><p className="text-[13px] text-muted-foreground">romkinggarcia@gmail.com</p></div></div>
    case "progress":
      return <div className="max-w-md space-y-2"><div className="flex justify-between text-[13px]"><span>Storage</span><span className="font-mono">42%</span></div><Progress value={42} /></div>
    case "scroll-area":
      return <ScrollArea className="h-56 max-w-md rounded-md border border-border"><div className="p-2">{Array.from({ length: 12 }, (_, i) => <p key={i} className="rounded-sm px-2 py-2 text-sm hover:bg-selection">Log event #{i + 1}</p>)}</div></ScrollArea>
    case "separator":
      return <div className="max-w-md space-y-4"><p className="text-sm">Configuration</p><Separator /><p className="text-sm text-muted-foreground">Connections</p><Separator /><p className="text-sm text-muted-foreground">Compliance</p></div>
    case "skeleton":
      return <div className="max-w-md space-y-3"><Skeleton className="h-8 w-40" /><Skeleton className="h-24 w-full" /><Skeleton className="h-8 w-2/3" /></div>
    case "spinner":
      return <div className="flex flex-wrap items-center gap-4"><Spinner /><Spinner className="text-accent" /><Spinner className="text-accent-secondary" /><Button disabled><Spinner className="mr-1.5" />Running</Button></div>
    case "toast":
      return <div className="grid gap-2 sm:grid-cols-3">{(["top-right", "top-center", "top-left", "bottom-right", "bottom-center", "bottom-left"] as const).map((position) => <Button key={position} variant="secondary" onClick={() => toast.success("Project settings saved", { position })}>{position}</Button>)}</div>
    case "toggle":
      return <div className="flex gap-2"><Toggle defaultPressed>General</Toggle><Toggle>Security</Toggle><Toggle>SSO</Toggle></div>
    case "breadcrumb":
      return <div className="space-y-4"><Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Dashboard", href: "/dashboard" }, { label: "Settings" }]} /><Breadcrumb items={[{ label: "Components" }, { label: "Breadcrumb" }]} /></div>
    case "empty-state":
      return <div className="w-full max-w-md"><EmptyState icon={Folder} title="No files yet" description="Upload files to get started with your project." action={<Button>Upload file</Button>} /></div>
    case "rating":
      return <div className="space-y-4"><div><p className="mb-2 text-[13px] text-muted-foreground">Interactive</p><Rating value={3} onValueChange={(v) => toast(`Rated ${v} stars`)} /></div><div><p className="mb-2 text-[13px] text-muted-foreground">Readonly</p><Rating value={4} readonly /></div></div>
    case "context-menu":
      return <ContextMenu><ContextMenuTrigger className="flex h-40 items-center justify-center rounded-md border border-dashed border-border text-[13px] text-muted-foreground">Right click here</ContextMenuTrigger><ContextMenuContent><ContextMenuLabel>Actions</ContextMenuLabel><ContextMenuItem>Copy</ContextMenuItem><ContextMenuItem>Paste</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem>Delete</ContextMenuItem></ContextMenuContent></ContextMenu>
    case "hover-card":
      return <HoverCard><HoverCardTrigger asChild><span className="text-sm font-medium text-foreground underline underline-offset-4 cursor-pointer">@rkingg</span></HoverCardTrigger><HoverCardContent className="w-64"><div className="flex items-center gap-3"><Avatar className="h-10 w-10"><AvatarFallback>RK</AvatarFallback></Avatar><div><p className="text-sm font-medium">rkingg</p><p className="text-[13px] text-muted-foreground">Builder of rkives</p></div></div></HoverCardContent></HoverCard>
    case "stepper":
      return <div className="w-full max-w-lg"><Stepper currentStep={1} steps={[{ label: "Account", description: "Basic info" }, { label: "Profile", description: "Photo & bio" }, { label: "Billing", description: "Payment method" }]} /></div>
    case "timeline":
      return <div className="w-full max-w-md"><Timeline items={[{ title: "Project created", time: "2 min ago" }, { title: "Database provisioned", time: "1 hour ago" }, { title: "First deployment", description: "v1.0.0 deployed to production", time: "Yesterday" }]} /></div>
    case "sidebar":
      return <div className="flex h-80 w-full overflow-hidden rounded-md border border-border"><Sidebar><SidebarHeader collapsed={false} onToggle={() => {}} logo={<span className="font-[family-name:var(--font-display)] text-sm font-semibold">rkives<span className="text-accent">.</span></span>} /><SidebarNav><SidebarGroup label="Main"><SidebarItem href="#" icon={<LayoutDashboard className="h-4 w-4" strokeWidth={1.8} />} label="Overview" active /><SidebarItem href="#" icon={<Inbox className="h-4 w-4" strokeWidth={1.8} />} label="Inbox" /><SidebarItem href="#" icon={<BarChart3 className="h-4 w-4" strokeWidth={1.8} />} label="Analytics" /></SidebarGroup><SidebarGroup label="Apps"><SidebarItem href="#" icon={<ShoppingCart className="h-4 w-4" strokeWidth={1.8} />} label="E-Commerce" /><SidebarItem href="#" icon={<Columns3 className="h-4 w-4" strokeWidth={1.8} />} label="Kanban" /></SidebarGroup></SidebarNav><SidebarFooter><SidebarItem href="#" icon={<Home className="h-4 w-4" strokeWidth={1.8} />} label="Back to homepage" /></SidebarFooter></Sidebar><div className="flex-1 bg-secondary/30 p-4"><p className="text-[13px] text-muted-foreground">Main content area</p></div></div>
    case "extended-sidebar":
      return <div className="flex h-80 w-full overflow-hidden rounded-md border border-border"><Sidebar collapsed={false}><SidebarHeader logo={<span className="font-[family-name:var(--font-display)] text-sm font-semibold">rkives<span className="text-accent">.</span></span>} /><SidebarNav><SidebarGroup label="Nav"><SidebarItem href="#" icon={<LayoutDashboard className="h-4 w-4" strokeWidth={1.8} />} label="Dashboard" active /><SidebarItem href="#" icon={<Box className="h-4 w-4" strokeWidth={1.8} />} label="Components" /></SidebarGroup></SidebarNav></Sidebar><ExtendedSidebar expanded={true}><ExtendedSidebarHeader><span className="text-[13px] font-medium">Components</span></ExtendedSidebarHeader><ExtendedSidebarContent><ExtendedSidebarGroup label="Layout"><ExtendedSidebarItem href="#" label="Card" active /><ExtendedSidebarItem href="#" label="Sidebar" /><ExtendedSidebarItem href="#" label="Empty State" /></ExtendedSidebarGroup><ExtendedSidebarGroup label="Forms"><ExtendedSidebarItem href="#" label="Button" /><ExtendedSidebarItem href="#" label="Input" /><ExtendedSidebarItem href="#" label="Select" /></ExtendedSidebarGroup></ExtendedSidebarContent></ExtendedSidebar><div className="flex-1 bg-secondary/30 p-4"><p className="text-[13px] text-muted-foreground">Main content area</p></div></div>
    default:
      return <div className="text-sm text-muted-foreground">Preview coming soon.</div>
  }
}

function RadioRow({ value, title, desc }: { value: string; title: string; desc: string }) {
  return <label className="flex gap-3 border-b border-border p-4 last:border-0"><RadioGroupItem value={value} /><span><span className="block text-sm font-medium">{title}</span><span className="text-[13px] text-muted-foreground">{desc}</span></span></label>
}

function SwitchRow({ title }: { title: string }) {
  return <div className="flex items-center justify-between rounded-md border border-border p-3"><div><p className="text-sm font-medium">{title}</p><p className="text-[13px] text-muted-foreground">Receive updates for important events.</p></div><Switch /></div>
}

function DemoTable({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border">
      <Table>
        <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Type</TableHead><TableHead>Size</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
        <TableBody>{rows.map((row) => <TableRow key={row[0]}>{row.map((cell, i) => <TableCell key={cell} className={i === 0 ? "font-medium" : "text-muted-foreground"}>{i === 3 ? <Badge variant={cell === "Paused" ? "outline" : "success"}>{cell}</Badge> : cell}</TableCell>)}</TableRow>)}</TableBody>
      </Table>
    </div>
  )
}
