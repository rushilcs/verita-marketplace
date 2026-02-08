import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export default function ConfirmPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Check Your Email"
        description="Confirm your email to complete account setup."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <p className="text-sm text-text-secondary">
          We sent a confirmation link to your email. Open the link to verify
          your account.
        </p>
        <div className="mt-4">
          <Button variant="secondary" asChild>
            <Link href="/auth/sign-in">Back To Sign In</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
