import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { ProfileForm } from "@/components/profile/profile-form";
import { requireDevSession } from "@/lib/devSession";
import { getProfileByEmail } from "@/lib/devProfiles";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = requireDevSession();
  const profile = await getProfileByEmail(session.email);
  const isIncomplete = !profile?.full_name || !profile?.resume_filename;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Your Profile"
        description="Keep your details up to date for faster reviews."
      />
      {isIncomplete ? (
        <div className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-surface-muted p-4 text-sm text-text-secondary md:flex-row md:items-center md:justify-between">
          <span>
            Profile incomplete. Add your name and resume file to finish setup.
          </span>
          <Button variant="secondary" asChild>
            <a href="#profile-form">Complete Profile</a>
          </Button>
        </div>
      ) : null}
      <ProfileForm
        email={session.email}
        fullName={profile?.full_name ?? ""}
        resumeOriginalName={profile?.resume_original_name ?? null}
        resumeFilename={profile?.resume_filename ?? null}
        resumeUploadedAt={profile?.resume_uploaded_at ?? null}
        domainSkills={profile?.domain_skills ?? []}
        region={profile?.region ?? []}
      />
    </div>
  );
}
