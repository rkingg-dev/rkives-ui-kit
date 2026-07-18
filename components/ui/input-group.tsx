import * as React from "react";
import { cn } from "@/lib/utils";

const InputGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex h-8 items-stretch overflow-hidden rounded-md border border-border-control bg-secondary transition-[border-color,box-shadow,background-color] duration-150 focus-within:border-strong focus-within:ring-1 focus-within:ring-ring",
        "[&>div]:w-auto [&>div]:min-w-0 [&>div]:flex-1",
        "[&_input]:h-full [&_input]:rounded-none [&_input]:border-0 [&_input]:bg-transparent [&_input]:focus-visible:ring-0",
        "[&>button]:h-full [&>button]:rounded-none [&>button]:border-0 [&>button]:border-l [&>button]:border-border-control [&>button]:bg-transparent [&>button]:px-3 [&>button]:shadow-none [&>button:hover]:translate-y-0 [&>button:hover]:bg-selection",
        "[&>button:first-child]:border-l-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
InputGroup.displayName = "InputGroup";

export { InputGroup };
