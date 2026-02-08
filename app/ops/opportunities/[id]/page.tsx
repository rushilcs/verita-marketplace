import Link from "next/link";
import { notFound } from "next/navigation";

import { EmptyState } from "@/components/empty-state";
import { OpportunityForm } from "@/components/ops/opportunity-form";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { updateApplicationStatus } from "@/lib/actions/applications";
import { updateOpportunity } from "@/lib/actions/opportunities";
import { listApplicationsByOpportunity } from "@/lib/devApplications";
import { getOpportunityById } from "@/lib/devOpportunities";
import { listProfiles } from "@/lib/devProfiles";
import { requireDevSession } from "@/lib/devSession";

type OpsOpportunityDetailProps = {
  params: { id: string };
};

const transitionMap: Record<
  string,
  Array<"under_review" | "interview" | "accepted" | "rejected">
> = {
  applied: ["under_review"],
  under_review: ["interview"],
  interview: ["accepted", "rejected"]
};

export default async function OpsOpportunityDetailPage({
  params
}: OpsOpportunityDetailProps) {
  const session = requireDevSession();
  if (session.role !== "ops") {
    return (
      <EmptyState
        title="Access Restricted"
        description="This View Is Available To Ops Only."
      />
    );
  }

  const opportunity = await getOpportunityById(params.id);

  if (!opportunity) {
    notFound();
  }

  const applications = await listApplicationsByOpportunity(opportunity.id);
  const profiles = await listProfiles();
  const profileMap = new Map(
    profiles.map((profile) => [profile.user_id, profile])
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title={opportunity.title}
        description="Update details and review applications."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <h2 className="text-base font-semibold">Edit Opportunity</h2>
        <div className="mt-4">
          <OpportunityForm
            action={updateOpportunity.bind(null, opportunity.id)}
            defaultValues={opportunity}
            submitLabel="Save Changes"
          />
        </div>
      </div>
      <div className="rounded-lg border border-border-subtle bg-surface shadow-card">
        <div className="border-b border-border-subtle px-4 py-3 text-sm font-semibold">
          Applications
        </div>
        {applications.length === 0 ? (
          <div className="p-6 text-sm text-text-secondary">
            No Applications Yet.
          </div>
        ) : (
          applications.map((application) => {
            const profile = profileMap.get(application.user_id);
            return (
              <div
                key={application.id}
                className="flex flex-col gap-3 border-b border-border-subtle px-4 py-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <Link
                    href={`/ops/talents/${application.user_id}`}
                    className="text-sm font-semibold text-text-primary hover:underline"
                  >
                    {profile?.full_name ?? "Talent"}
                  </Link>
                  <p className="text-xs text-text-secondary">
                    {profile?.email ?? "No Email On File"}
                  </p>
                </div>
                <StatusBadge status={application.status} />
                <div className="flex flex-wrap gap-2">
                  {(transitionMap[application.status] ?? []).map((next) => (
                    <form
                      key={next}
                      action={updateApplicationStatus.bind(
                        null,
                        application.id,
                        next
                      )}
                    >
                      <Button variant="secondary" size="sm">
                        Mark {toTitleCase(next.replace("_", " "))}
                      </Button>
                    </form>
                  ))}
                </div>
              </div>
            );
          })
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
