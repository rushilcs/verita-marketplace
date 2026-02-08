"use client";

import { useEffect } from "react";

import { EmptyState } from "@/components/empty-state";

export default function OpportunityDetailError({
  error
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <EmptyState
      title="Unable to load opportunity"
      description="Please refresh the page or try again later."
    />
  );
}
