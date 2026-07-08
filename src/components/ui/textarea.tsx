import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-28 w-full rounded-xl border border-white/10 bg-carbon-850 px-4 py-3",
      "text-base text-frost placeholder:text-frost-muted/70",
      "transition-colors duration-200",
      "hover:border-white/20 focus:border-accent-bright focus:outline-none",
      "disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
