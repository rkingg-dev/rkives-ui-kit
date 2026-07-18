"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { GitBranch, LogIn } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center px-4 py-10">
      <Card className="grid w-full max-w-4xl overflow-hidden lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="border-b border-border p-8 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-border bg-secondary">
            <LogIn className="h-5 w-5 text-accent" />
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm leading-5 text-muted-foreground">Sign in to manage dashboards, components, and workspace settings.</p>
        </div>
        <CardContent className="space-y-4 p-8">
          <Button variant="secondary" className="w-full"><GitBranch className="h-4 w-4" /> Continue with GitHub</Button>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.08em] text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Email</label>
            <Input type="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Password</label>
            <Input type="password" placeholder="Enter your password" />
          </div>
          <Button className="w-full">Sign In</Button>
          <div className="text-center text-sm">
            <Link href="#" className="text-sm text-muted hover:text-foreground transition-colors">
              Forgot password?
            </Link>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/dashboard/register"
              className="font-medium text-accent hover:text-foreground transition-colors"
            >
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
