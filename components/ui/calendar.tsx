import * as React from "react"
import { CaptionProps, DayPicker, useNavigation } from "react-day-picker"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

const monthLabels = Array.from({ length: 12 }, (_, index) =>
  new Date(2026, index, 1).toLocaleString("en", { month: "long" })
)

function CalendarCaption({
  displayMonth,
  id,
  fromYear,
  toYear,
}: CaptionProps & { fromYear: number; toYear: number }) {
  const { goToMonth, nextMonth, previousMonth } = useNavigation()
  const years = Array.from({ length: toYear - fromYear + 1 }, (_, index) => fromYear + index)
  const activeMonth = displayMonth.getMonth()
  const activeYear = displayMonth.getFullYear()

  const setMonth = (month: number) => {
    goToMonth(new Date(activeYear, month, 1))
  }

  const setYear = (year: number) => {
    goToMonth(new Date(year, activeMonth, 1))
  }

  return (
    <div id={id} className="flex min-h-9 items-center justify-center gap-1.5 px-1">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-[13px] font-medium text-foreground transition-colors hover:bg-selection">
            {monthLabels[activeMonth]}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="max-h-72 min-w-36 overflow-y-auto">
          {monthLabels.map((month, index) => (
            <DropdownMenuItem key={month} onClick={() => setMonth(index)}>
              {month}
              {index === activeMonth ? <Check className="ml-auto h-3.5 w-3.5" /> : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-[13px] font-medium text-foreground transition-colors hover:bg-selection">
            {activeYear}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="max-h-72 min-w-28 overflow-y-auto">
          {years.map((year) => (
            <DropdownMenuItem key={year} onClick={() => setYear(year)}>
              {year}
              {year === activeYear ? <Check className="ml-auto h-3.5 w-3.5" /> : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="ml-1 flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!previousMonth}
          onClick={() => previousMonth && goToMonth(previousMonth)}
          className={cn(buttonVariants({ variant: "outline" }), "h-8 w-8 p-0 text-muted-foreground disabled:opacity-40")}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next month"
          disabled={!nextMonth}
          onClick={() => nextMonth && goToMonth(nextMonth)}
          className={cn(buttonVariants({ variant: "outline" }), "h-8 w-8 p-0 text-muted-foreground disabled:opacity-40")}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

function Calendar({
  className,
  classNames,
  components,
  fromYear = 2020,
  showOutsideDays = true,
  toYear = 2035,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      fromYear={fromYear}
      toYear={toYear}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col gap-4 sm:flex-row",
        month: "space-y-3",
        vhidden: "sr-only",
        caption: "flex min-h-9 items-center justify-center gap-2 px-1",
        caption_label: "pointer-events-none inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-[13px] font-medium text-foreground",
        caption_dropdowns: "flex items-center justify-center gap-1.5",
        dropdown_month: "relative inline-flex",
        dropdown_year: "relative inline-flex",
        dropdown:
          "absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0",
        dropdown_icon: "ml-1 h-3.5 w-3.5 text-muted-foreground",
        nav: "flex items-center gap-1",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-8 w-8 bg-transparent p-0 text-muted-foreground opacity-70 hover:text-foreground hover:opacity-100"
        ),
        table: "mt-2 w-full border-collapse",
        head_row: "flex",
        head_cell:
          "flex h-8 w-10 items-center justify-center rounded-md text-[13px] font-normal text-muted-foreground",
        row: "mt-1.5 flex w-full",
        cell: cn(
          "relative flex h-9 w-10 items-center justify-center p-0 text-center text-sm",
          "[&:has([aria-selected].day-range-end)]:rounded-r-md",
          "[&:has([aria-selected].day-outside)]:bg-selection/50",
          "[&:has([aria-selected])]:bg-selection",
          "first:[&:has([aria-selected])]:rounded-l-md",
          "last:[&:has([aria-selected])]:rounded-r-md",
          "focus-within:relative focus-within:z-20"
        ),
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-8 w-8 p-0 font-normal aria-selected:opacity-100"
        ),
        day_range_end:
          "day-range-end rounded-md bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground",
        day_selected:
          "bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        day_today: "bg-selection text-accent",
        day_outside:
          "text-muted-foreground opacity-50 aria-selected:bg-selection/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        day_disabled: "text-muted-foreground opacity-50",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        Caption: (captionProps) => <CalendarCaption {...captionProps} fromYear={fromYear} toYear={toYear} />,
        IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
        IconDropdown: ({ ...props }) => <ChevronDown className={cn("h-3.5 w-3.5", props.className)} />,
        ...components,
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
