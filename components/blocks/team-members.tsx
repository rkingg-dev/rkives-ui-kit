import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mail, MoreVertical } from "lucide-react"

interface TeamMember {
  name: string
  role: string
  email: string
  status: "active" | "invited" | "inactive"
  initials: string
}

interface TeamMembersProps extends React.HTMLAttributes<HTMLDivElement> {
  members: TeamMember[]
}

const statusStyles: Record<string, string> = {
  active: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  invited: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  inactive: "border-border bg-secondary text-muted-foreground",
}

const TeamMembers = React.forwardRef<HTMLDivElement, TeamMembersProps>(
  ({ className, members, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardContent className="p-0">
          {members.map((member, i) => (
            <div key={member.email} className={cn("flex items-center gap-3 px-4 py-3", i < members.length - 1 && "border-b border-border")}>
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-[11px]">{member.initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{member.name}</p>
                <p className="truncate text-[13px] text-muted-foreground">{member.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", statusStyles[member.status])}>
                  {member.status}
                </span>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                  <MoreVertical className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
          <div className="border-t border-border px-4 py-3">
            <Button variant="secondary" size="sm" className="w-full">
              <Mail className="mr-1.5 h-3.5 w-3.5" />
              Invite member
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }
)
TeamMembers.displayName = "TeamMembers"

export { TeamMembers }
export type { TeamMember }
