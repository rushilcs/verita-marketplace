import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { ResendConfirmation } from "@/components/auth/resend-confirmation";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type CallbackPageProps = {
  searchParams: { code?: string; error?: string; error_description?: string };
};

export default async function AuthCallbackPage({
  searchParams
}: CallbackPageProps) {
  const supabase = getSupabaseServerClient();
  const code = searchParams.code;
  const error = searchParams.error;
  const errorDescription = searchParams.error_description;

  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Unable To Confirm"
          description="The confirmation link is invalid or expired."
        />
        <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
          <p className="text-sm text-text-secondary">
            {errorDescription ?? "Please request a new confirmation email."}
          </p>
          <div className="mt-4">
            <ResendConfirmation />
          </div>
          <div className="mt-4">
            <Button variant="secondary" asChild>
              <Link href="/auth/sign-in">Back To Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!code) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Invalid Confirmation Link"
          description="The confirmation link is missing or expired."
        />
        <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
          <ResendConfirmation />
          <Button variant="secondary" asChild>
            <Link href="/auth/sign-in">Back To Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
  if (exchangeError) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Unable To Confirm"
          description="The confirmation link is invalid or expired."
        />
        <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
          <p className="text-sm text-text-secondary">
            {exchangeError.message}
          </p>
          <div className="mt-4">
            <ResendConfirmation />
          </div>
          <div className="mt-4">
            <Button variant="secondary" asChild>
              <Link href="/auth/sign-in">Back To Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }
  await supabase.auth.signOut();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Email Confirmed"
        description="Your email is confirmed. You can sign in now."
      />
      <div className="rounded-lg border border-border-subtle bg-surface p-6 shadow-card">
        <Button asChild>
          <Link href="/auth/sign-in">Go To Sign In</Link>
        </Button>
      </div>
    </div>
  );
}
