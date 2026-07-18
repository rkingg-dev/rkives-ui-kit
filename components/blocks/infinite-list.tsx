"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface InfiniteListProps<T> {
  renderItem: (item: T, index: number) => React.ReactNode
  data: T[]
  hasMore: boolean
  isFetching: boolean
  onLoadMore: () => void
  className?: string
  renderNoResults?: () => React.ReactNode
  renderEndMessage?: () => React.ReactNode
  renderSkeleton?: (count: number) => React.ReactNode
}

const DefaultNoResults = () => (
  <div className="py-10 text-center text-sm text-muted-foreground">No results.</div>
)

const DefaultEndMessage = () => (
  <div className="py-4 text-center text-sm text-muted-foreground">You've reached the end.</div>
)

const DefaultSkeleton = (count: number) => (
  <div className="flex flex-col gap-3 px-4 py-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="h-4 w-full animate-pulse rounded-md bg-selection" />
    ))}
  </div>
)

function InfiniteList<T>({
  renderItem,
  data,
  hasMore,
  isFetching,
  onLoadMore,
  className,
  renderNoResults = DefaultNoResults,
  renderEndMessage = DefaultEndMessage,
  renderSkeleton = DefaultSkeleton,
}: InfiniteListProps<T>) {
  const sentinelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isFetching) {
          onLoadMore()
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px 100px 0px" }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMore, isFetching, onLoadMore])

  return (
    <div className={cn("relative h-full overflow-auto", className)}>
      {data.length === 0 && !isFetching && renderNoResults()}
      {data.map((item, index) => renderItem(item, index))}
      {isFetching && renderSkeleton(3)}
      <div ref={sentinelRef} style={{ height: 1 }} />
      {!hasMore && data.length > 0 && renderEndMessage()}
    </div>
  )
}

export { InfiniteList }
