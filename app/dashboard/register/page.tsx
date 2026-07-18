"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { GitBranch, UserPlus } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center px-4 py-10">
      <Card className="grid w-full max-w-4xl overflow-hidden lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="border-b border-border p-8 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-border bg-secondary">
            <UserPlus className="h-5 w-5 text-accent" />
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold">Create your account</h1>
          <p className="mt-2 text-sm leading-5 text-muted-foreground">Start with a workspace profile and connect the tools you use later.</p>
        </div>
        <CardContent className="space-y-4 p-8">
          <Button variant="secondary" className="w-full"><GitBranch className="h-4 w-4" /> Continue with GitHub</Button>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.08em] text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Full Name</label>
            <Input placeholder="John Doe" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Email</label>
            <Input type="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Password</label>
            <Input type="password" placeholder="Create a password" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Confirm Password</label>
            <Input type="password" placeholder="Repeat your password" />
          </div>
          <Button className="w-full">Create Account</Button>
          <p className="text-center text-xs text-muted-foreground">
            By creating an account, you agree to our{" "}
            <Link href="#" className="underline hover:text-foreground transition-colors">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="underline hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            .
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/dashboard/login"
              className="font-medium text-accent hover:text-foreground transition-colors"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
