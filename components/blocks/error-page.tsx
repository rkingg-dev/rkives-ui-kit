import * as React from "react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Home, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface ErrorPageProps extends React.HTMLAttributes<HTMLDivElement> {
  code?: string
  title?: string
  description?: string
}

const ErrorPage = React.forwardRef<HTMLDivElement, ErrorPageProps>(
  ({ className, code = "404", title, description, ...props }, ref) => {
    const defaults: Record<string, { title: string; description: string }> = {
      "404": {
        title: "Page not found",
        description: "The page you&apos;re looking for doesn&apos;t exist or has been moved.",
      },
      "500": {
        title: "Something went wrong",
        description: "An unexpected error occurred. Please try again later.",
      },
      "403": {
        title: "Access denied",
        description: "You don&apos;t have permission to view this page.",
      },
    }

    const content = defaults[code] || defaults["404"]

    return (
      <div
        ref={ref}
        className={cn("flex min-h-[60vh] items-center justify-center p-8", className)}
        {...props}
      >
        <Card className="max-w-sm text-center">
          <CardContent className="p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-selection">
              <AlertTriangle className="h-7 w-7 text-accent" strokeWidth={1.5} />
            </div>
            <p className="font-[family-name:var(--font-display)] text-5xl font-bold text-foreground">
              {code}
            </p>
            <h1 className="mt-3 text-lg font-medium text-foreground">
              {title || content.title}
            </h1>
            <p
              className="mt-2 text-[13px] text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: description || content.description }}
            />
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="/" className={buttonVariants({ variant: "secondary" })}>
                <ArrowLeft className="h-3.5 w-3.5" />
                Go back
              </Link>
              <Link href="/" className={buttonVariants()}>
                <Home className="h-3.5 w-3.5" />
                Home
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
)
ErrorPage.displayName = "ErrorPage"

export { ErrorPage }
