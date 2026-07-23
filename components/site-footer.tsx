"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function SiteFooter() {
  const pathname = usePathname()

  if (pathname.startsWith("/dashboard")) return null

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-8 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2 text-foreground">
          <span className="font-mono text-accent">&gt;_</span>
          <span className="font-medium">rkives ui kit</span>
        </Link>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/components" className="hover:text-foreground">Components</Link>
          <Link href="/changelog" className="hover:text-foreground">Changelog</Link>
          <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
          <a href="mailto:hello@rkingg.com" className="hover:text-foreground">hello@rkingg.com</a>
          <a href="https://rkingg.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            rkingg.com
          </a>
        </div>
      </div>
    </footer>
  )
}
