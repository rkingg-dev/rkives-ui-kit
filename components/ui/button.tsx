import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default:
    "border border-accent bg-accent text-accent-foreground hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]",
  secondary:
    "border border-border-control bg-secondary text-foreground hover:border-strong hover:bg-selection",
  outline:
    "border border-border-control bg-transparent text-foreground hover:border-strong hover:bg-selection",
  ghost:
    "border border-transparent bg-transparent text-foreground hover:bg-selection",
  destructive:
    "border border-destructive bg-destructive text-destructive-foreground hover:bg-red-700 hover:border-red-700",
};

const sizes = {
  sm: "h-6 px-2 text-xs",
  default: "h-7 px-2.5 text-[13px]",
};

const buttonVariants = ({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
} = {}) => {
  return cn(
    "relative inline-flex items-center justify-center cursor-pointer gap-2 text-center font-medium leading-none ease-out duration-150 rounded-md outline-hidden transition-all outline-0 hover:-translate-y-px active:translate-y-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
    sizes[size],
    variants[variant],
    className
  );
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "relative inline-flex items-center justify-center cursor-pointer gap-2 text-center font-normal ease-out duration-150 rounded-md outline-hidden transition-all outline-0 hover:-translate-y-px active:translate-y-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring data-[state=open]:bg-selection data-[state=open]:outline-ring data-[state=open]:border-button-hover",
          "font-medium leading-none disabled:pointer-events-none disabled:opacity-50",
          sizes[size],
          variants[variant],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
