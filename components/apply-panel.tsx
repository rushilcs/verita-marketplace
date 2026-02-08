"use client";

import * as React from "react";
import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { applyToOpportunity } from "@/lib/actions/applications";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";

type ApplyPanelProps = {
  opportunityId: string;
  hasResume: boolean;
  applicationStatus?: "applied" | "under_review" | "interview" | "accepted" | "rejected";
};

export function ApplyPanel({
  opportunityId,
  hasResume,
  applicationStatus
}: ApplyPanelProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const [message, setMessage] = React.useState<string | null>(null);
  const onApply = () => {
    setMessage(null);
    startTransition(async () => {
      const result = await applyToOpportunity(opportunityId);
      if (result?.error) {
        setMessage(result.error);
        return;
      }
      setMessage("Thanks for applying. We’ll review your application and update your status here.");
      window.setTimeout(() => {
        router.push("/applications");
      }, 5000);
    });
  };

  return (
    <div className="rounded-lg border border-border-subtle bg-surface p-4 shadow-card">
      <h3 className="text-sm font-semibold">Apply</h3>
      {applicationStatus ? (
        <div className="mt-4 flex items-center gap-2">
          <StatusBadge status={applicationStatus} />
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {hasResume ? (
            <div className="flex items-center gap-2 rounded-md border border-border-subtle bg-surface-muted px-3 py-2 text-xs text-text-secondary">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Resume On File
            </div>
          ) : (
            <div className="rounded-md border border-border-subtle bg-surface-muted px-3 py-2 text-xs text-text-secondary">
              Upload a resume PDF in your profile to apply.
            </div>
          )}
          <Button
            onClick={onApply}
            disabled={isPending || !hasResume}
            className="w-full group/cta"
          >
            {isPending ? "Submitting..." : "Apply Now"}
            {!isPending ? (
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none" />
            ) : null}
          </Button>
          {!hasResume ? (
            <Button variant="secondary" className="w-full" asChild>
              <Link href="/profile#resume-upload">Upload Resume (PDF)</Link>
            </Button>
          ) : null}
        </div>
      )}
      {message ? (
        <p className="mt-3 text-xs text-text-secondary">{message}</p>
      ) : null}
    </div>
  );
}
