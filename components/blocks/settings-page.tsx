"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Save, Bell, Shield, Palette, Eye } from "lucide-react"

interface SettingsPageProps extends React.HTMLAttributes<HTMLDivElement> {}

const SettingsPage = React.forwardRef<HTMLDivElement, SettingsPageProps>(
  ({ className, ...props }, ref) => {
    const [tab, setTab] = React.useState("general")

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Manage your account and preferences.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="mb-6 h-8">
              <TabsTrigger value="general" className="gap-1.5 px-3 text-xs"><Save className="h-3.5 w-3.5" />General</TabsTrigger>
              <TabsTrigger value="notifications" className="gap-1.5 px-3 text-xs"><Bell className="h-3.5 w-3.5" />Notifications</TabsTrigger>
              <TabsTrigger value="security" className="gap-1.5 px-3 text-xs"><Shield className="h-3.5 w-3.5" />Security</TabsTrigger>
              <TabsTrigger value="appearance" className="gap-1.5 px-3 text-xs"><Palette className="h-3.5 w-3.5" />Appearance</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[13px]">Display name</Label>
                <Input defaultValue="R King Garcia" className="h-8 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Email</Label>
                <Input defaultValue="rk@example.com" type="email" className="h-8 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Bio</Label>
                <textarea className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-strong focus:ring-1 focus:ring-ring" rows={3} defaultValue="Building things." />
              </div>
              <Separator />
              <Button size="sm">Save changes</Button>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              {[
                { label: "Email notifications", desc: "Receive updates via email" },
                { label: "Push notifications", desc: "Get push notifications in-app" },
                { label: "Weekly digest", desc: "Weekly summary of activity" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-[13px] text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="security" className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[13px]">Current password</Label>
                <Input type="password" className="h-8 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px]">New password</Label>
                <Input type="password" className="h-8 text-sm" />
              </div>
              <Button size="sm">Update password</Button>
            </TabsContent>

            <TabsContent value="appearance" className="space-y-4">
              {[
                { label: "Compact mode", desc: "Show denser layouts" },
                { label: "Reduced motion", desc: "Minimize animations" },
                { label: "High contrast", desc: "Increase contrast for accessibility" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-[13px] text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch />
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    )
  }
)
SettingsPage.displayName = "SettingsPage"

export { SettingsPage }
