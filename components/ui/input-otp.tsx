import * as React from "react";
import { cn } from "@/lib/utils";

interface InputOTPProps {
  value?: string;
  onChange?: (value: string) => void;
  length?: number;
  className?: string;
  disabled?: boolean;
}

function InputOTP({
  value = "",
  onChange,
  length = 6,
  className,
  disabled,
}: InputOTPProps) {
  const [activeIndex, setActiveIndex] = React.useState<number>(-1);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  const chars = value.split("").concat(Array(length - value.length).fill(""));
  const isComplete = value.length === length;

  const focusIndex = (index: number) => {
    const idx = Math.max(0, Math.min(index, length - 1));
    inputRefs.current[idx]?.focus();
    setActiveIndex(idx);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);
    if (!digit) return;
    const newValue = value.padEnd(index, " ").substring(0, index) + digit + value.substring(index + 1);
    onChange?.(newValue.trim().substring(0, length));
    if (index < length - 1) focusIndex(index + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[index]) {
        const newValue = value.substring(0, index) + value.substring(index + 1);
        onChange?.(newValue);
      }
      if (index > 0 && !value[index]) focusIndex(index - 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusIndex(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusIndex(index + 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusIndex(length - 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const data = e.clipboardData.getData("text").replace(/\D/g, "").substring(0, length);
    onChange?.(data);
    focusIndex(Math.min(data.length, length - 1));
  };

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="group"
      aria-label="One-time password input"
    >
      {Array.from({ length }, (_, i) => (
        <React.Fragment key={i}>
          <div className="relative">
            <input
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              value={chars[i] || ""}
              disabled={disabled}
              onFocus={() => setActiveIndex(i)}
              onBlur={() => setActiveIndex(-1)}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              onPaste={i === 0 ? handlePaste : undefined}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md border border-border-control bg-secondary text-center text-sm tabular-nums outline-none transition-all",
                "focus:border-strong focus:ring-1 focus:ring-ring",
                "disabled:cursor-not-allowed disabled:opacity-50",
                (chars[i] || activeIndex === i) && "border-strong",
                isComplete && "border-accent"
              )}
              aria-label={`Digit ${i + 1}`}
            />
          </div>
          {(i + 1) % 3 === 0 && i < length - 1 && (
            <div className="flex items-center justify-center" aria-hidden>
              <div className="h-1 w-1 rounded-full bg-border-strong" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export { InputOTP };
