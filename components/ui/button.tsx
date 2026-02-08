import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[12px] text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:color-mix(in_srgb,var(--accent),transparent_60%)] disabled:pointer-events-none disabled:opacity-60 active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]",
  {
    variants: {
      variant: {
        default:
          "bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent),white_6%),var(--accent))] text-white shadow-[0_1px_2px_rgba(16,24,40,0.12)] hover:brightness-95",
        secondary:
          "border border-border-subtle bg-transparent text-text-primary hover:bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]",
        ghost:
          "bg-transparent text-text-primary hover:bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]"
      },
      size: {
        default: "h-10 px-4",
        sm: "h-9 px-3",
        lg: "h-11 px-5"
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
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
