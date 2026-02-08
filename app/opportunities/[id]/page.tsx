import { notFound } from "next/navigation";

import { ApplyPanel } from "@/components/apply-panel";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/ui/panel";
import { getOpportunityById } from "@/lib/devOpportunities";
import { requireDevSession } from "@/lib/devSession";
import { getProfileByEmail } from "@/lib/devProfiles";
import { getApplicationByUserAndOpportunity } from "@/lib/devApplications";

type OpportunityDetailPageProps = {
  params: { id: string };
};

export default async function OpportunityDetailPage({
  params
}: OpportunityDetailPageProps) {
  const session = requireDevSession();
  const opportunity = await getOpportunityById(params.id);

  if (!opportunity) {
    notFound();
  }

  const profile = await getProfileByEmail(session.email);
  const application = await getApplicationByUserAndOpportunity(
    session.userId,
    opportunity.id
  );

  const payLabel =
    opportunity.pay_min && opportunity.pay_max
      ? `$${opportunity.pay_min}–$${opportunity.pay_max} ${
          opportunity.pay_type === "hourly" ? "/hr" : ""
        }`
      : "Pay Varies";

  const hoursLabel =
    opportunity.estimated_hours_min && opportunity.estimated_hours_max
      ? `${opportunity.estimated_hours_min}–${opportunity.estimated_hours_max} hrs/wk`
      : "Hours Vary";

  const requirements = buildRequirements(opportunity.tags ?? []);
  const commitmentLabel = toTitleCase(opportunity.commitment_type);
  const locationLabel = opportunity.location
    ? toTitleCase(opportunity.location)
    : "Remote";

  return (
    <div className="space-y-6">
      <PageHeader
        title={opportunity.title}
        description="Review the details and apply when ready."
      />
      <div className="grid gap-6 md:grid-cols-[2.2fr_1fr]">
        <Panel className="space-y-6 p-6">
          <section className="space-y-3">
            <h2 className="text-base font-semibold">Core Information</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-xs text-text-muted">Pay</p>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-[color:color-mix(in_srgb,var(--accent),transparent_65%)]" />
                  {payLabel}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Time Commitment</p>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-[color:color-mix(in_srgb,var(--accent),transparent_65%)]" />
                  {hoursLabel} · {commitmentLabel}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Region / Remote</p>
                <p className="text-sm font-semibold text-text-primary">
                  {locationLabel}
                </p>
              </div>
            </div>
          </section>
          <section className="space-y-3">
            <h2 className="text-base font-semibold">Description</h2>
            <p className="text-sm text-text-secondary">
              {opportunity.description}
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-base font-semibold">Requirements</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm text-text-secondary">
              {requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </section>
          <section className="space-y-3">
            <h2 className="text-base font-semibold">Application Steps</h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-text-secondary">
              <li>Submit Application</li>
              <li>Resume Review</li>
              <li>Interview</li>
              <li>Onboarding</li>
            </ol>
          </section>
        </Panel>
        <div className="space-y-4 md:sticky md:top-24">
          {opportunity.status === "active" && profile?.role !== "ops" ? (
            <ApplyPanel
              opportunityId={opportunity.id}
              hasResume={Boolean(profile?.resume_filename)}
              applicationStatus={application?.status}
            />
          ) : (
            <div className="rounded-lg border border-border-subtle bg-surface p-4 text-xs text-text-secondary shadow-card">
              {profile?.role === "ops"
                ? "Ops Users Cannot Apply To Opportunities."
                : "Applications Are Currently Closed For This Opportunity."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function buildRequirements(tags: string[]) {
  if (tags.length === 0) {
    return [
      "Relevant experience aligned with the role responsibilities.",
      "Ability to follow detailed guidelines with consistent quality.",
      "Reliable communication and availability during assigned hours."
    ];
  }

  const map: Record<string, string> = {
    annotation: "1+ years of data annotation or comparable QA work.",
    qa: "Experience evaluating outputs against quality rubrics.",
    expert: "Professional or academic expertise in the relevant domain.",
    nlp: "Familiarity with NLP datasets and labeling guidelines.",
    vision: "Experience with image labeling tools and quality checks.",
    legal: "Legal domain knowledge with attention to compliance details.",
    healthcare: "Healthcare or clinical background with domain vocabulary.",
    finance: "Finance or accounting experience with analytical rigor.",
    safety: "Understanding of safety policies or trust & safety workflows.",
    audio: "Experience reviewing transcripts or audio QA tasks.",
    data: "Comfort with data cleanup, validation, and consistency checks.",
    guidelines: "Ability to interpret and improve annotation guidelines.",
    review: "Strong review skills with clear, actionable feedback.",
    project: "Ability to deliver work within project timelines."
  };

  const expanded = tags.map((tag) => map[tag] ?? `Experience with ${tag}.`);
  return [
    ...expanded,
    "Strong attention to detail and reliable throughput.",
    "Comfort working with common annotation and QA tools.",
    "Clear written communication and responsiveness."
  ].slice(0, 5);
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
