import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { listApplicationsByUser } from "@/lib/devApplications";
import { listOpportunities } from "@/lib/devOpportunities";
import { requireDevSession } from "@/lib/devSession";

export default async function ApplicationsPage() {
  const session = requireDevSession();
  const applications = await listApplicationsByUser(session.userId);
  const opportunities = await listOpportunities();
  const opportunityMap = new Map(
    opportunities.map((opportunity) => [opportunity.id, opportunity])
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Application Status"
        description="Track your progress and next steps."
      />
      {applications.length === 0 ? (
        <EmptyState
          title="No Applications Yet"
          description="Browse the marketplace to find your next opportunity."
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-card">
          {applications.map((application) => {
            const opportunity = opportunityMap.get(application.opportunity_id);
            const statusBar = renderStatusBar(application.status);
            const locationLabel = opportunity?.location
              ? toTitleCase(opportunity.location)
              : "Remote";
            const commitmentLabel = opportunity?.commitment_type
              ? toTitleCase(opportunity.commitment_type)
              : "";
            return (
              <div
                key={application.id}
                className="group relative grid gap-3 border-b border-border-subtle px-4 py-4 transition-colors hover:bg-surface-muted md:grid-cols-[2fr_auto]"
              >
                <Link
                  href={`/opportunities/${application.opportunity_id}`}
                  className="absolute inset-0"
                  aria-label={`View ${opportunity?.title ?? "Opportunity"}`}
                />
                <div className="min-w-0">
                  <Link
                    href={`/opportunities/${application.opportunity_id}`}
                    className="relative z-10 block text-sm font-semibold text-text-primary hover:underline"
                  >
                    {opportunity?.title ?? "Opportunity"}
                  </Link>
                  <p className="mt-1 text-xs text-text-secondary">
                    {locationLabel} · {commitmentLabel}
                  </p>
                  <div className="mt-3 relative z-10">{statusBar}</div>
                </div>
                <div className="relative z-10 text-xs text-text-muted">
                  {new Date(application.created_at).toLocaleDateString()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function renderStatusBar(status: string) {
  if (status === "rejected") {
    return (
      <p className="text-xs font-semibold text-danger">Rejected</p>
    );
  }

  const steps = ["applied", "under_review", "interview", "accepted"] as const;
  const labels = {
    applied: "Submitted",
    under_review: "Under Review",
    interview: "Interview",
    accepted: "Accepted"
  };

  return (
    <div className="inline-flex max-w-fit flex-wrap items-center gap-2 rounded-full border border-border-subtle bg-surface-muted px-2 py-1 text-[11px] uppercase tracking-wide">
      {steps.map((step) => {
        const isActive = step === status;
        const isAccepted = step === "accepted" && status === "accepted";
        return (
          <span
            key={step}
            className={`rounded-full px-2 py-1 ${
              isActive
                ? isAccepted
                  ? "bg-success text-white"
                  : "bg-accent text-white"
                : "text-text-muted"
            }`}
          >
            {labels[step]}
          </span>
        );
      })}
    </div>
  );
}

function toTitleCase(value: string) {
  const overrides: Record<string, string> = {
    qa: "QA",
    llm: "LLM",
    nlp: "NLP",
    ai: "AI",
    sme: "SME",
    us: "US",
    emea: "EMEA",
    apac: "APAC",
    latam: "LATAM"
  };
  return value
    .split(/[\s_-]+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (overrides[lower]) return overrides[lower];
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}
