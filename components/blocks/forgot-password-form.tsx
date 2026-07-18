"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, ArrowLeft, Send, CheckCircle2 } from "lucide-react";

interface ForgotPasswordFormProps {
  className?: string;
  onSendResetLink?: (email: string) => void;
  onBackToSignIn?: () => void;
}

function ForgotPasswordForm({
  className,
  onSendResetLink,
  onBackToSignIn,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSendResetLink?.(email);
    setSent(true);
  }

  if (sent) {
    return (
      <Card className={cn("w-full max-w-sm", className)}>
        <CardHeader className="space-y-1">
          <div className="flex justify-center pb-2">
            <div className="flex size-12 items-center justify-center rounded-full bg-selection">
              <CheckCircle2 className="size-6 text-accent" />
            </div>
          </div>
          <CardTitle className="text-center text-xl">
            Check your email
          </CardTitle>
          <CardDescription className="text-center">
            We&apos;ve sent a password reset link to{" "}
            <span className="font-medium text-foreground">{email}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center text-sm text-muted">
          <p>
            If you don&apos;t see it, check your spam folder or try
            again with a different email.
          </p>
        </CardContent>
        <CardFooter className="justify-center">
          <button
            type="button"
            onClick={onBackToSignIn}
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to sign in
          </button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className={cn("w-full max-w-sm", className)}>
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl">Forgot password?</CardTitle>
        <CardDescription>
          Enter your email and we&apos;ll send you a reset link
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="forgot-email">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <Input
                id="forgot-email"
                type="email"
                placeholder="m@example.com"
                className="pl-9"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full gap-2">
            <Send className="size-4" />
            Send reset link
          </Button>
          <button
            type="button"
            onClick={onBackToSignIn}
            className="inline-flex items-center justify-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to sign in
          </button>
        </CardFooter>
      </form>
    </Card>
  );
}

export { ForgotPasswordForm };
