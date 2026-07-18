import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default:
    "border-accent/40 bg-accent/10 text-accent",
  secondary:
    "border-border bg-secondary text-secondary-foreground",
  outline: "border-strong bg-transparent text-muted-foreground",
  success: "border-emerald-700/45 bg-emerald-600/10 text-emerald-700 dark:border-emerald-600/70 dark:bg-emerald-500/10 dark:text-emerald-300",
  warning: "border-amber-700/45 bg-amber-500/12 text-amber-700 dark:border-amber-500/50 dark:bg-amber-900/30 dark:text-amber-400",
  destructive: "border-transparent bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

const sizes = {
  sm: "px-1.5 py-0.5 text-[10px]",
  default: "px-2 py-0.5 text-[11px]",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

function Badge({
  className,
  variant = "default",
  size = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium leading-4 transition-colors focus:outline-none focus:ring-1 focus:ring-ring",
        sizes[size],
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
