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
import { Lock, ShieldCheck } from "lucide-react";

interface UpdatePasswordFormProps {
  className?: string;
  onUpdatePassword?: (data: {
    password: string;
  }) => void;
}

function UpdatePasswordForm({
  className,
  onUpdatePassword,
}: UpdatePasswordFormProps) {
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) return;
    onUpdatePassword?.({ password });
  }

  const passwordsMatch =
    !confirmPassword || password === confirmPassword;

  return (
    <Card className={cn("w-full max-w-sm", className)}>
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl">Update password</CardTitle>
        <CardDescription>
          Enter your new password below
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="update-password">New password</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <Input
                id="update-password"
                type="password"
                placeholder="••••••••"
                className="pl-9"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="update-confirm-password">
              Confirm new password
            </Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <Input
                id="update-confirm-password"
                type="password"
                placeholder="••••••••"
                className={cn(
                  "pl-9",
                  !passwordsMatch && "border-red-500"
                )}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            {!passwordsMatch && (
              <p className="text-xs text-red-500">
                Passwords do not match
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full gap-2">
            <ShieldCheck className="size-4" />
            Update password
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export { UpdatePasswordForm };
