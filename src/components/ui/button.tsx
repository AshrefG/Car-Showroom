import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button system. Radius rule: interactive controls are pills.
 * Tactile press feedback is built in (scale on :active).
 */
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full",
    "font-semibold tracking-tight transition-all duration-300",
    "focus-visible:outline-2 focus-visible:outline-accent-bright focus-visible:outline-offset-4",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-white shadow-[0_8px_32px_rgba(28,105,212,0.35)] hover:bg-accent-bright hover:shadow-[0_10px_40px_rgba(28,105,212,0.5)]",
        ghost:
          "border border-white/15 bg-white/[0.03] text-frost backdrop-blur-sm hover:border-white/35 hover:bg-white/[0.07]",
        dark: "bg-carbon-800 text-frost hover:bg-carbon-700",
      },
      size: {
        sm: "h-9 px-5 text-sm",
        md: "h-12 px-7 text-sm",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
