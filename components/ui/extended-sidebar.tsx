"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface ExtendedSidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  expanded?: boolean
  width?: number
}

const ExtendedSidebar = React.forwardRef<HTMLDivElement, ExtendedSidebarProps>(
  ({ className, expanded = false, width = 200, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex h-full border-r border-border bg-card transition-all duration-200 overflow-hidden",
          expanded ? "opacity-100" : "w-0 opacity-0",
          className
        )}
        style={{ width: expanded ? width : 0 }}
        {...props}
      >
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    )
  }
)
ExtendedSidebar.displayName = "ExtendedSidebar"

interface ExtendedSidebarHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const ExtendedSidebarHeader = React.forwardRef<HTMLDivElement, ExtendedSidebarHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex h-12 items-center border-b border-border px-3", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
ExtendedSidebarHeader.displayName = "ExtendedSidebarHeader"

interface ExtendedSidebarContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const ExtendedSidebarContent = React.forwardRef<HTMLDivElement, ExtendedSidebarContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex-1 overflow-y-auto", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
ExtendedSidebarContent.displayName = "ExtendedSidebarContent"

interface ExtendedSidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
}

const ExtendedSidebarGroup = React.forwardRef<HTMLDivElement, ExtendedSidebarGroupProps>(
  ({ className, label, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("border-t border-border px-2 py-2.5", className)}
        {...props}
      >
        {label && (
          <p className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground">
            {label}
          </p>
        )}
        <div className="space-y-px">{children}</div>
      </div>
    )
  }
)
ExtendedSidebarGroup.displayName = "ExtendedSidebarGroup"

interface ExtendedSidebarItemProps extends React.HTMLAttributes<HTMLAnchorElement> {
  href: string
  icon?: React.ReactNode
  label: string
  active?: boolean
}

const ExtendedSidebarItem = React.forwardRef<HTMLAnchorElement, ExtendedSidebarItemProps>(
  ({ className, href, icon, label, active, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={cn(
          "flex h-[30px] items-center gap-2 rounded-md px-2 text-[13px] leading-none transition-colors duration-150",
          active
            ? "bg-selection font-medium text-foreground"
            : "text-muted-foreground hover:bg-selection hover:text-foreground",
          className
        )}
        {...props}
      >
        {icon}
        <span>{label}</span>
      </a>
    )
  }
)
ExtendedSidebarItem.displayName = "ExtendedSidebarItem"

export {
  ExtendedSidebar,
  ExtendedSidebarHeader,
  ExtendedSidebarContent,
  ExtendedSidebarGroup,
  ExtendedSidebarItem,
}
