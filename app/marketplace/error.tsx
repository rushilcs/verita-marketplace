"use client";

import { useEffect } from "react";

import { EmptyState } from "@/components/empty-state";

export default function MarketplaceError({
  error
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <EmptyState
      title="Unable to load opportunities"
      description="Please refresh the page or try again in a few minutes."
    />
  );
}
