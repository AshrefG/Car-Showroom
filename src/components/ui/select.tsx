import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Native select, styled to the system. Native keeps mobile pickers,
 * keyboard navigation and screen-reader behavior for free.
 */
const Select = React.forwardRef<
  HTMLSelectElement,
  React.ComponentProps<"select">
>(({ className, children, ...props }, ref) => (
  <div className="relative">
    <select
      ref={ref}
      className={cn(
        "h-12 w-full appearance-none rounded-xl border border-white/10 bg-carbon-850 px-4 pr-10",
        "text-base text-frost transition-colors duration-200",
        "hover:border-white/20 focus:border-accent-bright focus:outline-none",
        "disabled:opacity-50 [color-scheme:dark]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-frost-muted"
      strokeWidth={2}
      aria-hidden
    />
  </div>
));
Select.displayName = "Select";

export { Select };
