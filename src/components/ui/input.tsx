import * as React from "react";
import { cn } from "@/lib/utils";

/** Radius rule: inputs are 12px. */
const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "h-12 w-full rounded-xl border border-white/10 bg-carbon-850 px-4",
        "text-base text-frost placeholder:text-frost-muted/70",
        "transition-colors duration-200",
        "hover:border-white/20 focus:border-accent-bright focus:outline-none",
        "focus-visible:outline-none disabled:opacity-50",
        "[color-scheme:dark]",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
