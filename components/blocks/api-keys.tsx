"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Key, Copy, Plus, Trash2, Eye, EyeOff } from "lucide-react"

interface APIKey {
  label: string
  key: string
  created: string
  lastUsed: string
  status: "active" | "expired" | "revoked"
}

interface APIKeysProps extends React.HTMLAttributes<HTMLDivElement> {
  keys: APIKey[]
}

const statusStyles: Record<string, string> = {
  active: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  expired: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  revoked: "border-border bg-secondary text-muted-foreground",
}

const APIKeys = React.forwardRef<HTMLDivElement, APIKeysProps>(
  ({ className, keys, ...props }, ref) => {
    const [visibleKeys, setVisibleKeys] = React.useState<Set<number>>(new Set())

    const toggleVisible = (i: number) => {
      setVisibleKeys((prev) => {
        const next = new Set(prev)
        if (next.has(i)) next.delete(i); else next.add(i)
        return next
      })
    }

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>API Keys</CardTitle>
            <CardDescription>Manage your API keys for programmatic access.</CardDescription>
          </div>
          <Button size="sm">
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Create key
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {keys.map((apiKey, i) => (
            <div key={apiKey.key} className="rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Key className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{apiKey.label}</span>
                  <Badge className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", statusStyles[apiKey.status])}>
                    {apiKey.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => toggleVisible(i)}>
                    {visibleKeys.has(i) ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="mt-2 font-mono text-[13px] text-muted-foreground">
                {visibleKeys.has(i) ? apiKey.key : `${apiKey.key.slice(0, 8)}${"•".repeat(24)}${apiKey.key.slice(-4)}`}
              </div>
              <div className="mt-2 flex gap-4 text-[11px] text-muted-foreground">
                <span>Created: {apiKey.created}</span>
                <span>Last used: {apiKey.lastUsed}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }
)
APIKeys.displayName = "APIKeys"

export { APIKeys }
export type { APIKey }
