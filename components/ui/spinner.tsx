import * as React from "react"
import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const sequence = [0, 1, 2, 5, 4, 3]

  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn("grid h-3 w-5 grid-cols-3 place-items-center gap-x-1 gap-y-1", className)}
      {...props}
    >
      {sequence.map((order, index) => (
        <span
          key={index}
          className="h-1 w-1 rounded-full bg-current opacity-35 animate-[rk-spinner-dot_1320ms_ease-in-out_infinite]"
          style={{ animationDelay: `${order * 160}ms` }}
        />
      ))}
      <span className="sr-only">Loading</span>
    </div>
  )
}

export { Spinner }
