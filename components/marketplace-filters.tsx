"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const roleOptions = [
  { label: "Annotation", value: "annotation" },
  { label: "QA", value: "qa" },
  { label: "Expert", value: "expert" }
];

const payOptions = [
  { label: "$0–$40/hr", value: "0-40" },
  { label: "$40–$80/hr", value: "40-80" },
  { label: "$80+/hr", value: "80+" },
  { label: "Fixed $800–$1,200", value: "800-1200" },
  { label: "Fixed $1,200+", value: "1200+" }
];

const commitmentOptions = [
  { label: "Hourly", value: "hourly" },
  { label: "Contract", value: "contract" },
  { label: "Project", value: "project" }
];

const skillOptions = [
  { label: "Annotation", value: "annotation" },
  { label: "QA", value: "qa" },
  { label: "Expert", value: "expert" },
  { label: "NLP", value: "nlp" },
  { label: "Vision", value: "vision" },
  { label: "Safety", value: "safety" },
  { label: "Finance", value: "finance" },
  { label: "Healthcare", value: "healthcare" },
  { label: "Review", value: "review" }
];

const sortOptions = [
  { label: "Best Match", value: "best" },
  { label: "Pay High To Low", value: "pay_desc" },
  { label: "Pay Low To High", value: "pay_asc" },
  { label: "Date Posted", value: "date" }
];

export function MarketplaceFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  React.useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  const updateParam = React.useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  const updateMultiParam = React.useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const current = new Set(
        (searchParams.get(key) ?? "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      );
      if (current.has(value)) {
        current.delete(value);
      } else {
        current.add(value);
      }
      if (current.size === 0) {
        params.delete(key);
      } else {
        params.set(key, Array.from(current).join(","));
      }
      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  const selectedRoles = new Set(
    (searchParams.get("role") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  );
  const selectedPay = new Set(
    (searchParams.get("pay") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  );
  const selectedCommitment = new Set(
    (searchParams.get("commitment") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  );
  const selectedSkills = new Set(
    (searchParams.get("skill") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  );
  const selectedSort = searchParams.get("sort") ?? "best";

  const onSearch = () => {
    updateParam("q", query.trim());
  };

  const onReset = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    params.delete("role");
    params.delete("pay");
    params.delete("commitment");
    params.delete("skill");
    params.set("sort", "best");
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
    setQuery("");
  };

  return (
    <div className="space-y-3 rounded-lg border border-border-subtle bg-surface p-4 shadow-card">
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <Input
          className="h-11 text-base"
          placeholder="Search By Role, Skill, Or Domain"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onSearch();
          }}
        />
        <Button className="h-11" variant="secondary" onClick={onSearch}>
          Search
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              className={
                selectedRoles.size
                  ? "bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]"
                  : ""
              }
            >
              Role Type ({selectedRoles.size || "All"})
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 space-y-2">
            {roleOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedRoles.has(option.value)}
                  onChange={() => updateMultiParam("role", option.value)}
                />
                {option.label}
              </label>
            ))}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              className={
                selectedPay.size
                  ? "bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]"
                  : ""
              }
            >
              Pay Range ({selectedPay.size || "All"})
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 space-y-2">
            {payOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedPay.has(option.value)}
                  onChange={() => updateMultiParam("pay", option.value)}
                />
                {option.label}
              </label>
            ))}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              className={
                selectedCommitment.size
                  ? "bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]"
                  : ""
              }
            >
              Commitment ({selectedCommitment.size || "All"})
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 space-y-2">
            {commitmentOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedCommitment.has(option.value)}
                  onChange={() => updateMultiParam("commitment", option.value)}
                />
                {option.label}
              </label>
            ))}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              className={
                selectedSkills.size
                  ? "bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]"
                  : ""
              }
            >
              Skill/Domain ({selectedSkills.size || "All"})
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 space-y-2">
            {skillOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedSkills.has(option.value)}
                  onChange={() => updateMultiParam("skill", option.value)}
                />
                {option.label}
              </label>
            ))}
          </PopoverContent>
        </Popover>
        <label className="flex items-center gap-2 text-xs text-text-secondary">
          <span>Sort By</span>
          <select
            className={`h-10 rounded-md border border-border-subtle bg-surface px-3 text-sm text-text-primary ${
              selectedSort !== "best"
                ? "bg-[color:color-mix(in_srgb,var(--accent),transparent_92%)]"
                : ""
            }`}
            value={selectedSort}
            onChange={(event) => updateParam("sort", event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <Button variant="ghost" onClick={onReset}>
          Reset Filters
        </Button>
      </div>
    </div>
  );
}
