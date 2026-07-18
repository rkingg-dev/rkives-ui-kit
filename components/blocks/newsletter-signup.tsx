"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, CheckCircle, Loader2 } from "lucide-react"

interface NewsletterSignupProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  placeholder?: string
  buttonText?: string
  onSubscribe?: (email: string) => Promise<void> | void
}

const NewsletterSignup = React.forwardRef<HTMLDivElement, NewsletterSignupProps>(
  (
    {
      className,
      title = "Stay in the loop",
      description = "Get notified when we publish new components and updates.",
      placeholder = "you@example.com",
      buttonText = "Subscribe",
      onSubscribe,
      ...props
    },
    ref
  ) => {
    const [email, setEmail] = React.useState("")
    const [loading, setLoading] = React.useState(false)
    const [success, setSuccess] = React.useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      if (!email) return
      setLoading(true)
      try {
        await onSubscribe?.(email)
        setSuccess(true)
        setEmail("")
      } catch {
        // keep state as is
      } finally {
        setLoading(false)
      }
    }

    return (
      <Card ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        <CardHeader className="space-y-1">
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="flex items-center gap-2 rounded-md border border-emerald-700/45 bg-emerald-600/10 p-3">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
              <span className="text-[13px] text-emerald-600">You&apos;re subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder={placeholder}
                  className="pl-9"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : buttonText}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    )
  }
)
NewsletterSignup.displayName = "NewsletterSignup"

export { NewsletterSignup }
