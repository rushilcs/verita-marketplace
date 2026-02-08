import Link from "next/link";
import { redirect } from "next/navigation";

import { PageHeader } from "@/components/page-header";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { getUser, getProfile } from "@/lib/supabase/helpers";

export default async function SignUpPage() {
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
        title="Create Account"
        description="Set up your Verita account to get started."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <SignUpForm />
        <p className="mt-3 text-xs text-text-secondary">
          We’ll email you a confirmation link to activate your account.
        </p>
        <p className="mt-4 text-xs text-text-secondary">
          Already have an account?{" "}
          <Link className="text-accent hover:underline" href="/auth/sign-in">
            Sign In
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
