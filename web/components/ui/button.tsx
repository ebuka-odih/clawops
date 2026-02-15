import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-accent to-accent2 text-white shadow-[0_8px_20px_rgba(99,102,241,.34)] hover:brightness-110",
        secondary:
          "glass-panel text-textMain hover:border-borderStrong hover:bg-surface2",
        ghost: "text-muted hover:text-textMain hover:bg-surface2",
        destructive:
          "bg-danger/90 text-white hover:bg-danger shadow-[0_8px_20px_rgba(239,68,68,.3)]"
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 rounded-lg px-4",
        lg: "h-12 rounded-xl px-6 text-base",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
