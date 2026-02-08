import * as React from "react";

import { cn } from "@/lib/utils";

type PanelProps = React.HTMLAttributes<HTMLDivElement> & {
  withRail?: boolean;
};

export function Panel({ className, withRail = true, ...props }: PanelProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-border-subtle bg-surface shadow-card",
        withRail
          ? "before:absolute before:left-3 before:top-4 before:bottom-4 before:w-[2px] before:rounded-full before:bg-accent before:content-['']"
          : "",
        className
      )}
      {...props}
    />
  );
}
