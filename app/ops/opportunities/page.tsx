import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { OpportunityForm } from "@/components/ops/opportunity-form";
import {
  createOpportunity,
  deleteOpportunity,
  pauseOpportunity,
  resumeOpportunity
} from "@/lib/actions/opportunities";
import { listApplications } from "@/lib/devApplications";
import { listOpportunities } from "@/lib/devOpportunities";
import { requireDevSession } from "@/lib/devSession";

export default async function OpsOpportunitiesPage() {
  const session = requireDevSession();
  if (session.role !== "ops") {
    return (
      <EmptyState
        title="Access Restricted"
        description="This View Is Available To Ops Only."
      />
    );
  }

  const opportunities = (await listOpportunities()).sort((a, b) => {
    if (a.is_priority === b.is_priority) {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    return a.is_priority ? -1 : 1;
  });
  const applications = await listApplications();

  const applicationCounts = applications.reduce<Record<string, number>>(
    (acc, application) => {
      acc[application.opportunity_id] =
        (acc[application.opportunity_id] ?? 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="Ops Opportunities"
        description="Create and manage marketplace opportunities."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <h2 className="text-base font-semibold">Create Opportunity</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Publish new roles with pay and requirements.
        </p>
        <div className="mt-4">
          <OpportunityForm action={createOpportunity} submitLabel="Create" />
        </div>
      </div>
      <div className="rounded-lg border border-border-subtle bg-surface shadow-card">
        <div className="border-b border-border-subtle px-4 py-3 text-sm font-semibold">
          Current Opportunities
        </div>
        {opportunities.length === 0 ? (
          <div className="p-6 text-sm text-text-secondary">
            No Opportunities Created Yet.
          </div>
        ) : (
          opportunities.map((opportunity) => (
            <div
              key={opportunity.id}
              className="flex flex-col gap-2 border-b border-border-subtle px-4 py-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-sm font-semibold">{opportunity.title}</p>
                <p className="text-xs text-text-secondary">
                  {toTitleCase(opportunity.status)} ·{" "}
                  {toTitleCase(opportunity.visibility)} ·{" "}
                  {applicationCounts[opportunity.id] ?? 0} Applications
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/ops/opportunities/${opportunity.id}`}
                  className="text-sm text-accent hover:underline"
                >
                  Manage
                </Link>
                {opportunity.status === "paused" ? (
                  <form action={resumeOpportunity.bind(null, opportunity.id)}>
                    <button className="text-xs text-text-secondary hover:underline">
                      Resume
                    </button>
                  </form>
                ) : (
                  <form action={pauseOpportunity.bind(null, opportunity.id)}>
                    <button className="text-xs text-text-secondary hover:underline">
                      Pause
                    </button>
                  </form>
                )}
                <form action={deleteOpportunity.bind(null, opportunity.id)}>
                  <button className="text-xs text-danger hover:underline">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function toTitleCase(value: string) {
  return value
    .split(/[\s_-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
