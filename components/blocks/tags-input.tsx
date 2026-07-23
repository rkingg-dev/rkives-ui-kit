import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface TagsInputProps {
  value?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  maxTags?: number;
}

function TagsInput({
  value = [],
  onChange,
  placeholder = "Add tag...",
  className,
  disabled,
  maxTags,
}: TagsInputProps) {
  const [inputValue, setInputValue] = React.useState("");

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed) return;
    if (value.includes(trimmed)) return;
    if (maxTags && value.length >= maxTags) return;
    onChange?.([...value, trimmed]);
  };

  const removeTag = (tag: string) => {
    onChange?.(value.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(inputValue);
      setInputValue("");
    } else if (e.key === "Backspace" && !inputValue && value.length > 0) {
      removeTag(value[value.length - 1]);
    }
  };

  return (
    <div
      className={cn(
        "flex min-h-7 flex-wrap items-center gap-1.5 rounded-md border border-border-control bg-secondary px-2.5 py-1 transition-[border-color,box-shadow] duration-150 focus-within:border-strong focus-within:ring-1 focus-within:ring-ring",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      onClick={() => {
        const input = document.getElementById("tags-input-field");
        input?.focus();
      }}
    >
      {value.map((tag) => (
        <Badge
          key={tag}
          variant="secondary"
          className="h-5 gap-1 pl-1.5 pr-1 text-xs font-normal"
        >
          {tag}
          <button
            type="button"
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              removeTag(tag);
            }}
            className="ml-0.5 rounded-sm p-0.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-3 w-3" />
            <span className="sr-only">Remove {tag}</span>
          </button>
        </Badge>
      ))}
      <input
        id="tags-input-field"
        type="text"
        value={inputValue}
        disabled={disabled}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (inputValue) {
            addTag(inputValue);
            setInputValue("");
          }
        }}
        placeholder={value.length === 0 ? placeholder : ""}
        className="min-w-[60px] flex-1 bg-transparent text-[13px] text-foreground outline-none placeholder:text-muted-foreground"
      />
    </div>
  );
}

export { TagsInput };
