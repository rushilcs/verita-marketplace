import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border border-border-subtle px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
  {
    variants: {
      variant: {
        neutral: "bg-surface-muted text-text-secondary",
        primary:
          "border-transparent bg-[color:color-mix(in_srgb,var(--accent),transparent_85%)] text-accent",
        secondary: "bg-transparent text-text-secondary",
        indigo: "bg-[color:color-mix(in_srgb,var(--accent),transparent_85%)] text-accent",
        blue: "bg-[color:color-mix(in_srgb,#3b82f6,transparent_85%)] text-[#3b82f6]",
        green: "bg-[color:color-mix(in_srgb,var(--success),transparent_85%)] text-success",
        gray: "bg-surface-muted text-text-muted"
      }
    },
    defaultVariants: {
      variant: "neutral"
    }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
