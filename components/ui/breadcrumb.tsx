import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface BreadcrumbItemData {
  label: string
  href?: string
}

interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items?: BreadcrumbItemData[]
  separator?: React.ReactNode
}

interface BreadcrumbItemProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode
}

interface BreadcrumbLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string
  children?: React.ReactNode
}

interface BreadcrumbSeparatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode
}

const BreadcrumbSeparator: React.FC<BreadcrumbSeparatorProps> = ({ className, children, ...props }) => (
  <span className={cn("flex items-center", className)} {...props}>
    {children || <ChevronRight className="h-3 w-3 text-muted-foreground" />}
  </span>
)

const BreadcrumbLink: React.FC<BreadcrumbLinkProps> = ({ className, href, children, ...props }) => (
  <a
    href={href}
    className={cn("text-muted-foreground transition-colors hover:text-foreground", className)}
    {...props}
  >
    {children}
  </a>
)

const BreadcrumbItem: React.FC<BreadcrumbItemProps> = ({ className, children, ...props }) => (
  <span className={cn("font-medium text-foreground", className)} {...props}>
    {children}
  </span>
)

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator, children, ...props }, ref) => {
    if (items) {
      return (
        <nav ref={ref} aria-label="Breadcrumb" className={cn("flex items-center gap-1.5 text-[13px]", className)} {...props}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <React.Fragment key={index}>
                {index > 0 && <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
                {isLast || !item.href ? (
                  <BreadcrumbItem>{item.label}</BreadcrumbItem>
                ) : (
                  <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                )}
              </React.Fragment>
            )
          })}
        </nav>
      )
    }

    return (
      <nav ref={ref} aria-label="Breadcrumb" className={cn("flex items-center gap-1.5 text-[13px]", className)} {...props}>
        {children}
      </nav>
    )
  }
)
Breadcrumb.displayName = "Breadcrumb"

export { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, type BreadcrumbItemData }
