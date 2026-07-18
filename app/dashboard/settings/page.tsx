"use client"
import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Save, Bell, Shield, Monitor, Info, Trash2, Download, Key, Globe, Palette,
  AlertTriangle, CheckCircle, Smartphone, Laptop, MonitorSpeaker, Mail,
  MessageSquare, Newspaper, Lock, Fingerprint, Eye, EyeOff, Clock,
  Sun, Moon, Contrast, Type, PanelLeftClose, Volume2,
} from "lucide-react"

const themes = [
  { value: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
  { value: "light", label: "Light", icon: Sun, description: "Bright and clean" },
  { value: "system", label: "System", icon: Monitor, description: "Match your OS" },
]

const accentColors = [
  { name: "Orange", value: "#EA580C", class: "bg-[#EA580C]" },
  { name: "Blue", value: "#3B82F6", class: "bg-[#3B82F6]" },
  { name: "Green", value: "#16A34A", class: "bg-[#16A34A]" },
  { name: "Purple", value: "#9333EA", class: "bg-[#9333EA]" },
  { name: "Pink", value: "#EC4899", class: "bg-[#EC4899]" },
  { name: "Teal", value: "#14B8A6", class: "bg-[#14B8A6]" },
]

export default function SettingsPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [bio, setBio] = useState("")
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(false)
  const [weeklyDigest, setWeeklyDigest] = useState(true)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [twoFactor, setTwoFactor] = useState(false)
  const [fontSize, setFontSize] = useState("medium")
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [accentColor, setAccentColor] = useState("#EA580C")
  const [compactMode, setCompactMode] = useState(false)
  const [animations, setAnimations] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [fontScale, setFontScale] = useState([100])
  const [sidebarWidth, setSidebarWidth] = useState([240])

  return (
    <TooltipProvider>
      <div className="mx-auto max-w-5xl space-y-6 p-6">
        <Breadcrumb>
          <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><span>Settings</span></BreadcrumbItem>
        </Breadcrumb>

        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your account settings and preferences.</p>
        </div>

        <Alert>
          <Info className="h-4 w-4" />
          <div>
            <p className="text-sm font-medium">Profile completeness: 72%</p>
            <p className="text-xs text-muted-foreground">Add your bio and website to complete your profile.</p>
          </div>
        </Alert>

        <Tabs defaultValue="general">
          <TabsList className="mb-6">
            <TabsTrigger value="general" className="gap-1.5"><Globe className="h-3.5 w-3.5" />General</TabsTrigger>
            <TabsTrigger value="notifications" className="gap-1.5"><Bell className="h-3.5 w-3.5" />Notifications</TabsTrigger>
            <TabsTrigger value="security" className="gap-1.5"><Shield className="h-3.5 w-3.5" />Security</TabsTrigger>
            <TabsTrigger value="appearance" className="gap-1.5"><Palette className="h-3.5 w-3.5" />Appearance</TabsTrigger>
          </TabsList>

          {/* ── GENERAL ── */}
          <TabsContent value="general">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Globe className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Profile Information</CardTitle></div>
                  <CardDescription className="text-xs">Your personal details and public information.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea id="bio" placeholder="Tell us about yourself" value={bio} onChange={(e) => setBio(e.target.value)} />
                    <p className="text-[11px] text-muted-foreground">{bio.length}/160 characters</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" defaultValue="Manila, Philippines" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="website">Website</Label>
                      <Input id="website" defaultValue="https://rkingg.com" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="asia-manila">
                      <SelectTrigger id="timezone" className="w-full"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asia-manila">Asia/Manila (GMT+8)</SelectItem>
                        <SelectItem value="america-ny">America/New York (GMT-4)</SelectItem>
                        <SelectItem value="europe-london">Europe/London (GMT+1)</SelectItem>
                        <SelectItem value="asia-tokyo">Asia/Tokyo (GMT+9)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-2">
                    <Tooltip><TooltipTrigger asChild><Button><Save className="mr-1.5 h-3 w-3" />Save Changes</Button></TooltipTrigger><TooltipContent>Save your profile changes</TooltipContent></Tooltip>
                    <Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="mr-1.5 h-3.5 w-3.5" />Delete Account</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Connected Accounts</CardTitle>
                  <CardDescription className="text-xs">Manage third-party service connections.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "GitHub", connected: true, username: "@rkingg" },
                    { name: "Google", connected: true, username: "hello@rkingg.com" },
                    { name: "Twitter / X", connected: false, username: null },
                    { name: "Discord", connected: false, username: null },
                  ].map((account) => (
                    <div key={account.name} className="flex items-center justify-between rounded-md border border-border p-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{account.name}</p>
                          <p className="text-[13px] text-muted-foreground">{account.username || "Not connected"}</p>
                        </div>
                      </div>
                      {account.connected ? (
                        <div className="flex items-center gap-2">
                          <Badge variant="success" size="sm">Connected</Badge>
                          <Button variant="ghost" size="sm">Disconnect</Button>
                        </div>
                      ) : (
                        <Button variant="outline" size="sm">Connect</Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Data & Privacy</CardTitle>
                  <CardDescription className="text-xs">Control your data and privacy settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Download className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Export data</p>
                        <p className="text-xs text-muted-foreground">Download all your data as a ZIP file.</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5" />Export</Button>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Profile visibility</p>
                        <p className="text-xs text-muted-foreground">Control who can see your profile.</p>
                      </div>
                    </div>
                    <Select defaultValue="public">
                      <SelectTrigger className="w-[120px] h-8"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                        <SelectItem value="team">Team only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Trash2 className="h-4 w-4 text-destructive" />
                      <div>
                        <p className="text-sm font-medium text-destructive">Delete account</p>
                        <p className="text-xs text-muted-foreground">Permanently delete your account and all data.</p>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ── NOTIFICATIONS ── */}
          <TabsContent value="notifications">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Bell className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Notification Channels</CardTitle></div>
                  <CardDescription className="text-xs">Choose how and where you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { id: "email-notif", label: "Email notifications", desc: "Receive updates via email.", icon: Mail, checked: emailNotifications, onChange: setEmailNotifications },
                    { id: "push-notif", label: "Push notifications", desc: "Receive push notifications in-app.", icon: Bell, checked: pushNotifications, onChange: setPushNotifications },
                    { id: "weekly-digest", label: "Weekly digest", desc: "Get a weekly summary of activity.", icon: Newspaper, checked: weeklyDigest, onChange: setWeeklyDigest },
                  ].map((item) => (
                    <div key={item.id}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <Label htmlFor={item.id}>{item.label}</Label>
                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                        <Switch id={item.id} checked={item.checked} onCheckedChange={item.onChange} />
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Volume2 className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="sound">Notification sounds</Label>
                        <p className="text-xs text-muted-foreground">Play a sound for new notifications.</p>
                      </div>
                    </div>
                    <Switch id="sound" checked={soundEnabled} onCheckedChange={setSoundEnabled} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Notification Categories</CardTitle>
                  <CardDescription className="text-xs">Select which types of notifications you want to receive.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { id: "comments", label: "Comments", desc: "When someone comments on your work.", defaultChecked: true },
                    { id: "mentions", label: "Mentions", desc: "When someone mentions you.", defaultChecked: true },
                    { id: "assignments", label: "Assignments", desc: "When a task is assigned to you.", defaultChecked: true },
                    { id: "deployments", label: "Deployments", desc: "Deployment status updates.", defaultChecked: false },
                    { id: "billing", label: "Billing alerts", desc: "Payment and invoice notifications.", defaultChecked: true },
                    { id: "marketing", label: "Product & marketing", desc: "New features, tips, and inspiration.", defaultChecked: false },
                  ].map((cat) => (
                    <div key={cat.id}>
                      <div className="flex items-center gap-3">
                        <Checkbox id={cat.id} defaultChecked={cat.defaultChecked} />
                        <div>
                          <Label htmlFor={cat.id} className="text-sm font-medium">{cat.label}</Label>
                          <p className="text-xs text-muted-foreground">{cat.desc}</p>
                        </div>
                      </div>
                      <Separator className="mt-3" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="schedule">
                  <AccordionTrigger className="text-sm">Quiet hours schedule</AccordionTrigger>
                  <AccordionContent>
                    <Card>
                      <CardContent className="space-y-4 pt-4">
                        <p className="text-xs text-muted-foreground">No notifications will be sent during quiet hours.</p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <Label>Start time</Label>
                            <Select defaultValue="22">
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                {[20, 21, 22, 23].map((h) => (
                                  <SelectItem key={h} value={String(h)}>{h}:00</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <Label>End time</Label>
                            <Select defaultValue="8">
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                {[6, 7, 8, 9, 10].map((h) => (
                                  <SelectItem key={h} value={String(h)}>{h}:00</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </TabsContent>

          {/* ── SECURITY ── */}
          <TabsContent value="security">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Key className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Change Password</CardTitle></div>
                  <CardDescription className="text-xs">Update your password regularly to keep your account secure.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <p className="text-sm">Your password was last changed 45 days ago.</p>
                  </Alert>
                  <div className="space-y-1.5">
                    <Label htmlFor="current-pw">Current password</Label>
                    <div className="relative">
                      <Input id="current-pw" type={passwordVisible ? "text" : "password"} placeholder="Enter current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
                      <Button variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3" onClick={() => setPasswordVisible(!passwordVisible)}>
                        {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="new-pw">New password</Label>
                    <Input id="new-pw" type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Password strength</Label>
                    <Progress value={65} className="h-2" />
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">Medium strength</span>
                      <span className="text-amber-600">Use 8+ characters with symbols</span>
                    </div>
                  </div>
                  <Button><Save className="mr-1.5 h-3 w-3" />Update Password</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Fingerprint className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Two-Factor Authentication</CardTitle></div>
                  <CardDescription className="text-xs">Add an extra layer of security to your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="2fa">Enable 2FA</Label>
                      <p className="text-xs text-muted-foreground">Use an authenticator app to generate one-time codes.</p>
                    </div>
                    <Switch id="2fa" checked={twoFactor} onCheckedChange={setTwoFactor} />
                  </div>
                  {twoFactor && (
                    <Alert>
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <p className="text-sm">Two-factor authentication is enabled. Your account is more secure.</p>
                    </Alert>
                  )}
                  <Separator />
                  <div className="space-y-2">
                    <Label>Recovery codes</Label>
                    <p className="text-xs text-muted-foreground">Used to access your account if you lose your 2FA device.</p>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5" />Download codes</Button>
                      <Button variant="ghost" size="sm">Regenerate</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Active Sessions</CardTitle></div>
                  <CardDescription className="text-xs">Devices currently signed into your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { device: "MacBook Pro", browser: "Chrome 120", location: "Manila, PH", ip: "120.28.x.x", current: true, time: "Active now", icon: Laptop },
                    { device: "iPhone 15 Pro", browser: "Safari 17", location: "Manila, PH", ip: "120.28.x.x", current: false, time: "2 hours ago", icon: Smartphone },
                    { device: "Windows PC", browser: "Firefox 121", location: "Cebu, PH", ip: "112.28.x.x", current: false, time: "3 days ago", icon: Monitor },
                  ].map((session, i) => {
                    const Icon = session.icon
                    return (
                      <div key={i} className="flex items-center justify-between rounded-md border border-border p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                            <Icon className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium">{session.device}</p>
                              {session.current && <Badge variant="success" size="sm">Current</Badge>}
                            </div>
                            <p className="text-xs text-muted-foreground">{session.browser} · {session.location} · {session.ip}</p>
                            <p className="text-[11px] text-muted-foreground">Last active: {session.time}</p>
                          </div>
                        </div>
                        {!session.current && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-destructive">Revoke</Button>
                            </TooltipTrigger>
                            <TooltipContent>Sign out this device</TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                    )
                  })}
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    <Trash2 className="mr-1.5 h-3.5 w-3.5" />Sign out all other sessions
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Login History</CardTitle>
                  <CardDescription className="text-xs">Recent sign-in attempts to your account.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { time: "Today, 2:30 PM", location: "Manila, PH", status: "success", device: "Chrome on macOS" },
                      { time: "Yesterday, 9:15 AM", location: "Manila, PH", status: "success", device: "Safari on iOS" },
                      { time: "Jul 14, 4:45 PM", location: "Unknown", status: "failed", device: "Unknown browser" },
                    ].map((login, i) => (
                      <div key={i} className="flex items-center justify-between rounded-md border border-border p-3">
                        <div className="flex items-center gap-3">
                          {login.status === "success" ? (
                            <CheckCircle className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                          )}
                          <div>
                            <p className="text-sm font-medium">{login.device}</p>
                            <p className="text-xs text-muted-foreground">{login.location} · {login.time}</p>
                          </div>
                        </div>
                        <Badge variant={login.status === "success" ? "success" : "destructive"} size="sm">
                          {login.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ── APPEARANCE ── */}
          <TabsContent value="appearance">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Palette className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Theme</CardTitle></div>
                  <CardDescription className="text-xs">Select your preferred color theme.</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup defaultValue="dark" className="grid grid-cols-3 gap-3">
                    {themes.map((theme) => {
                      const Icon = theme.icon
                      return (
                        <label key={theme.value} className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-border p-4 transition-colors hover:bg-selection data-[state=checked]:border-accent data-[state=checked]:bg-accent/5">
                          <RadioGroupItem value={theme.value} className="sr-only" />
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm font-medium">{theme.label}</span>
                          <span className="text-[11px] text-muted-foreground text-center">{theme.description}</span>
                        </label>
                      )
                    })}
                  </RadioGroup>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Accent Color</CardTitle>
                  <CardDescription className="text-xs">Choose your primary accent color.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3">
                    {accentColors.map((color) => (
                      <Tooltip key={color.value}>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => setAccentColor(color.value)}
                          className={`h-8 w-8 rounded-full ${color.class} transition-transform hover:scale-110 ${
                            accentColor === color.value ? "ring-2 ring-offset-2 ring-offset-background" : ""
                          }`}
                          style={accentColor === color.value ? { ["--tw-ring-color" as string]: color.value } : {}}
                          />
                        </TooltipTrigger>
                        <TooltipContent>{color.name}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Type className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Typography</CardTitle></div>
                  <CardDescription className="text-xs">Adjust text size and spacing.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Font size</Label>
                      <span className="font-mono text-xs text-muted-foreground">{fontScale[0]}%</span>
                    </div>
                    <Slider value={fontScale} onValueChange={setFontScale} min={80} max={120} step={5} />
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                      <span>Small</span>
                      <span>Default</span>
                      <span>Large</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-1.5">
                    <Label>Font size preset</Label>
                    <Select value={fontSize} onValueChange={setFontSize}>
                      <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2"><Monitor className="h-4 w-4 text-muted-foreground" /><CardTitle className="text-sm">Layout</CardTitle></div>
                  <CardDescription className="text-xs">Customize the dashboard layout.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <PanelLeftClose className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label>Sidebar collapsed</Label>
                        <p className="text-xs text-muted-foreground">Start with sidebar in collapsed mode.</p>
                      </div>
                    </div>
                    <Switch />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Contrast className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label>Compact mode</Label>
                        <p className="text-xs text-muted-foreground">Reduce padding and spacing for denser layout.</p>
                      </div>
                    </div>
                    <Switch checked={compactMode} onCheckedChange={setCompactMode} />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Sidebar width</Label>
                      <span className="font-mono text-xs text-muted-foreground">{sidebarWidth[0]}px</span>
                    </div>
                    <Slider value={sidebarWidth} onValueChange={setSidebarWidth} min={200} max={320} step={10} />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MonitorSpeaker className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label>Animations</Label>
                        <p className="text-xs text-muted-foreground">Enable transitions and motion effects.</p>
                      </div>
                    </div>
                    <Switch checked={animations} onCheckedChange={setAnimations} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Font Family</CardTitle>
                  <CardDescription className="text-xs">Choose your preferred font.</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup defaultValue="inter" className="space-y-3">
                    {[
                      { value: "inter", label: "Inter", preview: "The quick brown fox jumps over the lazy dog.", family: "font-sans" },
                      { value: "system", label: "System", preview: "The quick brown fox jumps over the lazy dog.", family: "font-[family-name:var(--font-display)]" },
                      { value: "mono", label: "JetBrains Mono", preview: "const greeting = 'Hello, World!';", family: "font-mono" },
                    ].map((font) => (
                      <label key={font.value} className="flex cursor-pointer items-center gap-3 rounded-md border border-border p-3 transition-colors hover:bg-selection">
                        <RadioGroupItem value={font.value} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{font.label}</p>
                          <p className={`text-xs text-muted-foreground ${font.family}`}>{font.preview}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  )
}
