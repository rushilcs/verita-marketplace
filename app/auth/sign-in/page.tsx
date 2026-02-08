import Link from "next/link";
import { redirect } from "next/navigation";

import { PageHeader } from "@/components/page-header";
import { SignInForm } from "@/components/auth/sign-in-form";
import { ResendConfirmation } from "@/components/auth/resend-confirmation";
import { getUser, getProfile } from "@/lib/supabase/helpers";

export default async function SignInPage() {
  const user = await getUser();
  if (user) {
    const profile = await getProfile(user.id);
    if (profile?.role === "ops") {
      redirect("/ops/opportunities");
    }
    if (profile?.role === "talent") {
      redirect("/marketplace");
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sign In"
        description="Access your Verita account."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <SignInForm />
        <div className="mt-6 border-t border-border-subtle pt-4">
          <p className="text-xs text-text-secondary">
            Didn’t get a confirmation email?
          </p>
          <div className="mt-3">
            <ResendConfirmation />
          </div>
        </div>
        <p className="mt-4 text-xs text-text-secondary">
          New to Verita?{" "}
          <Link className="text-accent hover:underline" href="/auth/sign-up">
            Create An Account
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
