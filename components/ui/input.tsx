import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-7 px-2 text-xs",
  default: "h-8 px-2.5 text-[13px]",
};

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  error?: string;
  inputSize?: keyof typeof sizes;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, inputSize = "default", ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            "flex w-full rounded-lg border bg-card ring-offset-background file:border-0 file:bg-transparent file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            "rounded-md border-border-control bg-secondary text-foreground transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-muted-foreground focus-visible:border-strong focus-visible:ring-1 focus-visible:ring-ring",
            sizes[inputSize],
            error
              ? "border-red-500 focus-visible:ring-red-500"
              : "border-border-control",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
