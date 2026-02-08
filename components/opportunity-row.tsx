import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type OpportunityRowProps = {
  id: string;
  title: string;
  description: string;
  tags: string[] | null;
  primaryTag?: string | null;
  payMin: number | null;
  payMax: number | null;
  payType: "hourly" | "fixed";
  commitmentType: "hourly" | "contract" | "project";
  hoursMin: number | null;
  hoursMax: number | null;
  location: string | null;
  highLevelTag?: string | null;
  applied?: boolean;
  className?: string;
};

function formatPay(
  payMin: number | null,
  payMax: number | null,
  payType: "hourly" | "fixed"
) {
  if (!payMin && !payMax) return "Pay Varies";
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
  const min = payMin ? formatter.format(payMin) : "";
  const max = payMax ? formatter.format(payMax) : "";
  if (min && max) return `${min}–${max} ${payType === "hourly" ? "/hr" : ""}`;
  if (min) return `${min}+ ${payType === "hourly" ? "/hr" : ""}`;
  return `${max} ${payType === "hourly" ? "/hr" : ""}`;
}

function formatHours(hoursMin: number | null, hoursMax: number | null) {
  if (!hoursMin && !hoursMax) return "Hours Vary";
  if (hoursMin && hoursMax) return `${hoursMin}–${hoursMax} hrs/wk`;
  if (hoursMin) return `${hoursMin}+ hrs/wk`;
  return `${hoursMax} hrs/wk`;
}

function toTitleCase(value: string) {
  const overrides: Record<string, string> = {
    qa: "QA",
    llm: "LLM",
    nlp: "NLP",
    ai: "AI",
    sme: "SME",
    ops: "Ops",
    us: "US",
    emea: "EMEA",
    apac: "APAC",
    latam: "LATAM"
  };
  return value
    .split(/[\s/_-]+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (overrides[lower]) return overrides[lower];
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export function OpportunityRow({
  id,
  title,
  description,
  tags,
  primaryTag,
  payMin,
  payMax,
  payType,
  commitmentType,
  hoursMin,
  hoursMax,
  location,
  highLevelTag,
  applied,
  className
}: OpportunityRowProps) {
  const primary = primaryTag ?? tags?.[0] ?? null;
  const secondary = [
    highLevelTag ? toTitleCase(highLevelTag) : null,
    toTitleCase(commitmentType),
    location ? toTitleCase(location) : null,
    tags?.[0] && tags[0] !== primary ? toTitleCase(tags[0]) : null
  ].filter(Boolean) as string[];
  return (
    <div
      className={cn(
        "group relative grid min-h-[76px] cursor-pointer grid-cols-1 items-center gap-2 border-b border-border-subtle px-4 py-4 transition-colors transition-shadow hover:bg-[color:color-mix(in_srgb,var(--accent),transparent_96%)] hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent),transparent_88%)] md:grid-cols-[2.4fr_1fr_0.8fr_0.8fr_auto]",
        className
      )}
    >
      <Link
        href={`/opportunities/${id}`}
        className="absolute inset-0 z-0"
        aria-label={`View ${title}`}
      />
      <div className="pointer-events-none relative z-10 min-w-0">
        <p className="truncate text-[15px] font-semibold tracking-[-0.01em] text-text-primary">
          {title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[11px] text-text-muted">
          {description}
        </p>
      </div>
      <div className="pointer-events-none relative z-10 flex flex-wrap items-center gap-2 text-[11px] text-text-secondary">
        {primary ? <Badge variant="primary">{toTitleCase(primary)}</Badge> : null}
        {secondary.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>
      <div className="pointer-events-none relative z-10 inline-flex items-center gap-2 text-[11px] text-text-secondary">
        <span className="h-1.5 w-1.5 rounded-full bg-[color:color-mix(in_srgb,var(--accent),transparent_65%)]" />
        {formatPay(payMin, payMax, payType)}
      </div>
      <div className="pointer-events-none relative z-10 inline-flex items-center gap-2 text-[11px] text-text-secondary">
        <span className="h-1.5 w-1.5 rounded-full bg-[color:color-mix(in_srgb,var(--accent),transparent_65%)]" />
        {formatHours(hoursMin, hoursMax)}
      </div>
      <div className="relative z-20 flex justify-start md:justify-end pointer-events-auto">
        {applied ? (
          <Button size="sm" className="h-9" variant="secondary" disabled>
            Applied
          </Button>
        ) : (
          <Button size="sm" className="h-9" asChild>
            <Link href={`/opportunities/${id}`} className="group/cta">
              Apply{" "}
              <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
