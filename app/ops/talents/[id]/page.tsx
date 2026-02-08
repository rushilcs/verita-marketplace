import Link from "next/link";
import { promises as fs } from "fs";
import path from "path";
import { notFound } from "next/navigation";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { ResumePreview } from "@/components/ops/resume-preview";
import { requireDevSession } from "@/lib/devSession";
import { getProfileByUserId } from "@/lib/devProfiles";

type OpsTalentProfilePageProps = {
  params: { id: string };
};

export default async function OpsTalentProfilePage({
  params
}: OpsTalentProfilePageProps) {
  const session = requireDevSession();
  if (session.role !== "ops") {
    return (
      <EmptyState
        title="Access Restricted"
        description="This View Is Available To Ops Only."
      />
    );
  }

  const profile = await getProfileByUserId(params.id);
  if (!profile) {
    notFound();
  }

  let resumeFilename: string | null = profile.resume_filename ?? null;
  if (resumeFilename) {
    const filePath = path.join(
      process.cwd(),
      "data",
      "dev-resumes",
      resumeFilename
    );
    try {
      await fs.access(filePath);
    } catch {
      resumeFilename = null;
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={profile.full_name ?? "Talent Profile"}
        description="Review profile details for this applicant."
        action={
          <Link className="text-sm text-accent hover:underline" href="/ops/opportunities">
            Back to Ops
          </Link>
        }
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs text-text-muted">Email</p>
            <p className="text-sm font-semibold">{profile.email}</p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Role</p>
            <p className="text-sm font-semibold capitalize">{profile.role}</p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Region</p>
            <p className="text-sm font-semibold">
              {profile.region.length ? profile.region.join(", ") : "Not Specified"}
            </p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Resume</p>
            <ResumePreview filename={resumeFilename} />
          </div>
        </div>
        <div className="mt-6">
          <p className="text-xs text-text-muted">Domain Skills</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {profile.domain_skills.length ? (
              profile.domain_skills.map((skill) => (
                <Badge key={skill}>{toTitleCase(skill)}</Badge>
              ))
            ) : (
              <p className="text-sm text-text-secondary">None Listed.</p>
            )}
          </div>
        </div>
      </div>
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
