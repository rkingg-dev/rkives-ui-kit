"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { PanelLeftClose, PanelLeft } from "lucide-react"

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  collapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  width?: number
  collapsedWidth?: number
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, collapsed = false, onCollapsedChange, width = 224, collapsedWidth = 56, children, ...props }, ref) => {
    return (
      <aside
        ref={ref}
        className={cn(
          "flex flex-col border-r border-border bg-card transition-all duration-200",
          className
        )}
        style={{ width: collapsed ? collapsedWidth : width }}
        {...props}
      >
        {children}
      </aside>
    )
  }
)
Sidebar.displayName = "Sidebar"

interface SidebarHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  collapsed?: boolean
  onToggle?: () => void
  logo?: React.ReactNode
}

const SidebarHeader = React.forwardRef<HTMLDivElement, SidebarHeaderProps>(
  ({ className, collapsed, onToggle, logo, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex h-12 items-center border-b border-border px-3",
          collapsed && "justify-center",
          className
        )}
        {...props}
      >
        {logo && !collapsed && logo}
        {children}
        {onToggle && (
          <button
            onClick={onToggle}
            className={cn(
              "ml-auto rounded-md p-1 text-muted-foreground hover:bg-selection hover:text-foreground",
              collapsed && "ml-0"
            )}
          >
            {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        )}
      </div>
    )
  }
)
SidebarHeader.displayName = "SidebarHeader"

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  collapsed?: boolean
}

const SidebarNav = React.forwardRef<HTMLElement, SidebarNavProps>(
  ({ className, collapsed, children, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn("flex-1 overflow-y-auto", className)}
        {...props}
      >
        {children}
      </nav>
    )
  }
)
SidebarNav.displayName = "SidebarNav"

interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  collapsed?: boolean
  bordered?: boolean
}

const SidebarGroup = React.forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ className, label, collapsed, bordered = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("px-2 py-2.5", bordered && "border-t border-border", className)}
        {...props}
      >
        {label && !collapsed && (
          <p className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground">
            {label}
          </p>
        )}
        <div className="space-y-px">{children}</div>
      </div>
    )
  }
)
SidebarGroup.displayName = "SidebarGroup"

interface SidebarItemProps extends React.HTMLAttributes<HTMLAnchorElement> {
  href: string
  icon?: React.ReactNode
  label: string
  active?: boolean
  collapsed?: boolean
}

const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ className, href, icon, label, active, collapsed, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={cn(
          "flex h-[30px] items-center gap-2 rounded-md px-2 text-[13px] leading-none transition-colors duration-150",
          collapsed && "justify-center px-0",
          active
            ? "bg-selection font-medium text-foreground"
            : "text-muted-foreground hover:bg-selection hover:text-foreground",
          className
        )}
        title={collapsed ? label : undefined}
        {...props}
      >
        {icon}
        {!collapsed && <span>{label}</span>}
      </a>
    )
  }
)
SidebarItem.displayName = "SidebarItem"

interface SidebarFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  bordered?: boolean
}

const SidebarFooter = React.forwardRef<HTMLDivElement, SidebarFooterProps>(
  ({ className, bordered = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("p-2", bordered && "border-t border-border", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
SidebarFooter.displayName = "SidebarFooter"

export {
  Sidebar,
  SidebarHeader,
  SidebarNav,
  SidebarGroup,
  SidebarItem,
  SidebarFooter,
}
