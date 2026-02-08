import { PageHeader } from "@/components/page-header";
import { DevSignInForm } from "@/components/dev/dev-sign-in-form";

export default function DevSignInPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dev Sign In"
        description="DEV MODE: This is a temporary sign-in used for building the Marketplace UI."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <DevSignInForm />
      </div>
    </div>
  );
}
