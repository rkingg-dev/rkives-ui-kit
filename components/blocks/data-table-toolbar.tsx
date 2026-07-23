import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export interface FilterOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface ColumnFilter {
  id: string;
  label: string;
  options: FilterOption[];
}

export interface DataTableToolbarProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters?: ColumnFilter[];
  filterValues?: Record<string, string>;
  onFilterChange?: (columnId: string, value: string) => void;
  onClearFilters?: () => void;
  activeFilterCount?: number;
  children?: React.ReactNode;
  className?: string;
}

function DataTableToolbar({
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  filters,
  filterValues = {},
  onFilterChange,
  onClearFilters,
  activeFilterCount,
  children,
  className,
}: DataTableToolbarProps) {
  const hasActiveFilters = activeFilterCount !== undefined
    ? activeFilterCount > 0
    : Object.values(filterValues).some(Boolean);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder={searchPlaceholder}
          className="pl-8 h-7"
        />
      </div>

      {filters?.map((column) => (
        <Select
          key={column.id}
          value={filterValues[column.id] || ""}
          onValueChange={(value) => onFilterChange?.(column.id, value)}
        >
          <SelectTrigger className="h-7 w-[140px]">
            <SelectValue placeholder={column.label} />
          </SelectTrigger>
          <SelectContent>
            {column.options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                <span className="flex items-center gap-2">
                  {opt.icon}
                  {opt.label}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="h-7 gap-1 px-2 text-muted-foreground"
        >
          <X className="h-3.5 w-3.5" />
          Clear
          {activeFilterCount !== undefined && (
            <Badge variant="secondary" className="h-4 px-1 text-[11px]">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      )}

      {children && <div className="ml-auto flex items-center gap-2">{children}</div>}
    </div>
  );
}

export { DataTableToolbar };
