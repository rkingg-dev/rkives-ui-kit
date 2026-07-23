"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight, ArrowLeft, CreditCard, User, ClipboardCheck } from "lucide-react"

const multiSteps = [
  { id: "info", label: "Info", icon: User },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "confirm", label: "Confirm", icon: ClipboardCheck },
]

interface MultiStepFormProps extends React.HTMLAttributes<HTMLDivElement> {}

const MultiStepForm = React.forwardRef<HTMLDivElement, MultiStepFormProps>(
  ({ className, ...props }, ref) => {
    const [step, setStep] = React.useState(0)
    const [done, setDone] = React.useState(false)

    if (done) {
      return (
        <Card ref={ref} className={cn("", className)} {...props}>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
              <Check className="h-6 w-6 text-emerald-400" />
            </div>
            <CardTitle>Registration complete!</CardTitle>
            <p className="text-sm text-muted-foreground">Check your email for confirmation.</p>
            <Button size="sm" className="mt-2">Continue</Button>
          </CardContent>
        </Card>
      )
    }

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader>
          <div className="mb-4 flex items-center gap-2">
            {multiSteps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-medium", i <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground")}>
                  {i < step ? <Check className="h-3 w-3" /> : <s.icon className="h-3 w-3" />}
                </div>
                <span className={cn("text-xs", i <= step ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
                {i < multiSteps.length - 1 && <div className={cn("h-px w-6", i < step ? "bg-primary" : "bg-border")} />}
              </div>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 0 && (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-[13px]">First name</Label>
                  <Input placeholder="John" className="h-8 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[13px]">Last name</Label>
                  <Input placeholder="Doe" className="h-8 text-sm" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Email</Label>
                <Input type="email" placeholder="john@example.com" className="h-8 text-sm" />
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <div className="space-y-1.5">
                <Label className="text-[13px]">Card number</Label>
                <Input placeholder="4242 4242 4242 4242" className="h-8 text-sm" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-[13px]">Expiry</Label>
                  <Input placeholder="MM/YY" className="h-8 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[13px]">CVC</Label>
                  <Input placeholder="123" className="h-8 text-sm" />
                </div>
              </div>
            </>
          )}
          {step === 2 && (
            <div className="space-y-3 rounded-lg border border-border p-4">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Plan</span><span className="font-medium">Pro Plan — $29/mo</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Billing</span><span className="font-medium">Monthly</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Email</span><span className="font-medium">john@example.com</span></div>
              <div className="border-t border-border pt-3"><div className="flex justify-between text-sm font-semibold"><span>Total</span><span>$29/mo</span></div></div>
            </div>
          )}
          <div className="flex items-center justify-between pt-2">
            <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back
            </Button>
            <Button size="sm" onClick={step === 2 ? () => setDone(true) : () => setStep((s) => s + 1)}>
              {step === 2 ? "Confirm & Pay" : "Continue"} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }
)
MultiStepForm.displayName = "MultiStepForm"

export { MultiStepForm }
