"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface AvatarStackUser {
  name: string
  imageUrl?: string | null
}

interface AvatarStackProps {
  users: AvatarStackUser[]
  max?: number
  size?: "sm" | "default"
}

function AvatarStack({ users, max = 4, size = "default" }: AvatarStackProps) {
  const visibleUsers = users.slice(0, max)
  const overflow = users.length - max
  const sizeClass = size === "sm" ? "h-6 w-6" : "h-8 w-8"

  return (
    <div className="flex -space-x-2">
      {visibleUsers.map((user, i) => {
        const initials = user.name
          ?.split(" ")
          ?.map((w) => w[0])
          ?.join("")
          ?.toUpperCase()
        return (
          <Avatar key={i} className={cn(sizeClass, "ring-2 ring-card")}>
            {user.imageUrl && <AvatarImage src={user.imageUrl} alt={initials} />}
            <AvatarFallback className={size === "sm" ? "text-[10px]" : "text-xs"}>
              {initials || "?"}
            </AvatarFallback>
          </Avatar>
        )
      })}
      {overflow > 0 && (
        <div
          className={cn(
            "flex items-center justify-center rounded-full bg-selection text-xs font-medium text-foreground-muted ring-2 ring-card",
            sizeClass
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}

export { AvatarStack }
