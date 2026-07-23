"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { SiteCommandMenu } from "@/components/site-command-menu";

const links = [
  { href: "/components/components", label: "Components & Blocks" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Header() {
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[var(--background)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md border border-border-control bg-secondary font-mono text-[13px] font-semibold text-accent">
            &gt;_
          </div>
          <span className="text-sm font-semibold">
            rkives ui kit
          </span>
        </Link>
        <nav className="flex items-center gap-1.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                pathname === link.href
                  ? "text-accent"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <SiteCommandMenu />
          <ThemeToggle variant="plain" />
          <a
            href="https://rkingg.com"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}
          >
            rkingg.com <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  );
}
