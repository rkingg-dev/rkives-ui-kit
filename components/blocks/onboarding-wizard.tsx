"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight, ArrowLeft, Building, Users, Rocket } from "lucide-react"

const steps = [
  { id: "profile", label: "Profile", icon: Building },
  { id: "team", label: "Team", icon: Users },
  { id: "done", label: "Launch", icon: Rocket },
]

interface OnboardingWizardProps extends React.HTMLAttributes<HTMLDivElement> {}

const OnboardingWizard = React.forwardRef<HTMLDivElement, OnboardingWizardProps>(
  ({ className, ...props }, ref) => {
    const [step, setStep] = React.useState(0)
    const [complete, setComplete] = React.useState(false)

    if (complete) {
      return (
        <Card ref={ref} className={cn("", className)} {...props}>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
              <Check className="h-6 w-6 text-emerald-400" />
            </div>
            <CardTitle>You&apos;re all set!</CardTitle>
            <CardDescription>Your workspace is ready. Start building.</CardDescription>
            <Button size="sm" className="mt-2">Go to dashboard</Button>
          </CardContent>
        </Card>
      )
    }

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader>
          <div className="mb-4 flex items-center justify-between">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <div key={s.id} className="flex items-center gap-2">
                  <div className={cn("flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-medium", i <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground")}>
                    {i < step ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                  </div>
                  <span className={cn("text-[13px]", i <= step ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
                  {i < steps.length - 1 && <div className={cn("mx-2 h-px w-8", i < step ? "bg-primary" : "bg-border")} />}
                </div>
              )
            })}
          </div>
          <CardTitle>
            {step === 0 && "Create your profile"}
            {step === 1 && "Invite your team"}
            {step === 2 && "Choose your plan"}
          </CardTitle>
          <CardDescription>
            {step === 0 && "Tell us about yourself and your workspace."}
            {step === 1 && "Add team members to collaborate."}
            {step === 2 && "Pick a plan that fits your needs."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 0 && (
            <>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Workspace name</Label>
                <Input placeholder="Acme Inc." className="h-8 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Your role</Label>
                <Input placeholder="Developer" className="h-8 text-sm" />
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Team members (email)</Label>
                <Input placeholder="friend@example.com" className="h-8 text-sm" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["alice@co.com", "bob@co.com"].map((email) => (
                  <Badge key={email} variant="secondary" className="gap-1 rounded-full text-[11px]">
                    {email} <button className="text-muted-foreground hover:text-foreground">&times;</button>
                  </Badge>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { name: "Starter", price: "Free", features: "3 projects" },
                { name: "Pro", price: "$29", features: "Unlimited projects", popular: true },
                { name: "Enterprise", price: "$99", features: "Custom limits" },
              ].map((plan) => (
                <div key={plan.name} className={cn("cursor-pointer rounded-lg border p-3 transition-colors hover:border-strong", plan.popular && "border-primary")}>
                  {plan.popular && <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-primary">Popular</p>}
                  <p className="text-sm font-medium">{plan.name}</p>
                  <p className="text-lg font-bold">{plan.price}<span className="text-[13px] font-normal text-muted-foreground">/mo</span></p>
                  <p className="text-[13px] text-muted-foreground">{plan.features}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between pt-2">
            <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back
            </Button>
            <Button size="sm" onClick={step === 2 ? () => setComplete(true) : () => setStep((s) => s + 1)}>
              {step === 2 ? "Finish" : "Continue"} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }
)
OnboardingWizard.displayName = "OnboardingWizard"

export { OnboardingWizard }
