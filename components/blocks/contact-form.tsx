"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send } from "lucide-react"

interface ContactFormProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
}

const ContactForm = React.forwardRef<HTMLDivElement, ContactFormProps>(
  ({ className, title = "Get in touch", description = "We'd love to hear from you.", ...props }, ref) => {
    const [submitted, setSubmitted] = React.useState(false)

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      setSubmitted(true)
    }

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="flex flex-col items-center gap-2 py-6 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10">
                <Send className="h-5 w-5 text-emerald-400" />
              </div>
              <p className="text-sm font-medium">Message sent!</p>
              <p className="text-[13px] text-muted-foreground">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-[13px]">Name</Label>
                <Input id="name" placeholder="Your name" required className="h-8 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[13px]">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" required className="h-8 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-[13px]">Message</Label>
                <Textarea id="message" placeholder="Your message..." rows={4} required className="text-sm" />
              </div>
              <Button type="submit" size="sm" className="w-full">
                <Send className="mr-1.5 h-3.5 w-3.5" />
                Send message
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    )
  }
)
ContactForm.displayName = "ContactForm"

export { ContactForm }
