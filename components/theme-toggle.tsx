"use client";

import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({
  className,
  variant = "boxed",
}: {
  className?: string
  variant?: "boxed" | "plain"
}) {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      className={cn(
        "relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-0 outline-hidden transition-colors duration-150 ease-out hover:text-foreground active:text-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "boxed" && "border border-border-control bg-secondary hover:border-strong hover:bg-selection active:bg-selection",
        variant === "plain" && "border border-transparent bg-transparent hover:bg-secondary/60",
        className
      )}
      aria-label="Toggle theme"
    >
      {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
