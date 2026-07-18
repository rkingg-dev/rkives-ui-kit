"use client"

import { MousePointer2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface CursorProps {
  className?: string
  style?: React.CSSProperties
  color: string
  name: string
}

function Cursor({ className, style, color, name }: CursorProps) {
  return (
    <div className={cn("pointer-events-none", className)} style={style}>
      <MousePointer2 color={color} fill={color} size={30} />
      <div
        className="mt-1 rounded-sm px-2 py-1 text-center text-xs font-bold text-white"
        style={{ backgroundColor: color }}
      >
        {name}
      </div>
    </div>
  )
}

interface RealtimeCursorsProps {
  roomName?: string
  username?: string
}

function RealtimeCursors({ roomName, username }: RealtimeCursorsProps) {
  // Demo/static version - in production, connect to your realtime provider.
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-lg border border-border bg-card">
      <div className="p-4 text-sm text-muted-foreground">
        {roomName && username ? (
          <p>
            Connected to room: <span className="font-medium text-foreground">{roomName}</span> as{" "}
            <span className="font-medium text-foreground">{username}</span>
          </p>
        ) : (
          <p>Realtime cursors ready — connect your provider to enable.</p>
        )}
      </div>
      <Cursor
        className="absolute left-1/3 top-1/3"
        color="#EA580C"
        name={username || "You"}
      />
      <Cursor
        className="absolute left-2/3 top-1/2"
        color="#3B82F6"
        name="Demo User"
      />
    </div>
  )
}

export { Cursor, RealtimeCursors }
