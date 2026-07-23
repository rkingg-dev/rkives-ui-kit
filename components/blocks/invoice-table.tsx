import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"

interface InvoiceItem {
  id: string
  date: string
  amount: string
  status: "paid" | "pending" | "overdue" | "cancelled"
  description: string
}

const statusStyles: Record<string, string> = {
  paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  pending: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  overdue: "border-rose-500/30 bg-rose-500/10 text-rose-400",
  cancelled: "border-border bg-secondary text-muted-foreground",
}

interface InvoiceTableProps extends React.HTMLAttributes<HTMLDivElement> {
  invoices: InvoiceItem[]
}

const InvoiceTable = React.forwardRef<HTMLDivElement, InvoiceTableProps>(
  ({ className, invoices, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle>Invoices</CardTitle>
          <Button variant="secondary" size="sm" className="h-7 gap-1 text-[11px]">
            <FileText className="h-3.5 w-3.5" />
            View all
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="hidden border-b border-border px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground md:grid md:grid-cols-5">
            <span>Invoice</span>
            <span>Date</span>
            <span>Description</span>
            <span>Amount</span>
            <span>Status</span>
          </div>
          {invoices.map((inv, i) => (
            <div key={inv.id} className={cn("grid grid-cols-2 items-center gap-2 px-4 py-3 text-sm md:grid-cols-5", i < invoices.length - 1 && "border-b border-border")}>
              <div className="flex items-center gap-2 md:col-span-1">
                <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium">{inv.id}</span>
              </div>
              <span className="hidden text-muted-foreground md:block">{inv.date}</span>
              <span className="hidden truncate text-muted-foreground md:block">{inv.description}</span>
              <span className="text-right font-medium md:text-left">{inv.amount}</span>
              <div className="flex items-center justify-end gap-2 md:justify-between">
                <Badge className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", statusStyles[inv.status])}>
                  {inv.status}
                </Badge>
                <Button variant="ghost" size="sm" className="hidden h-6 w-6 p-0 md:flex">
                  <Download className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }
)
InvoiceTable.displayName = "InvoiceTable"

export { InvoiceTable }
export type { InvoiceItem }
