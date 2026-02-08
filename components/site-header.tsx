"use client";

import * as React from "react";
import Link from "next/link";

import { RoleLinks } from "@/components/auth/role-links";
import { AuthControls } from "@/components/auth/auth-controls";

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [isDevSession, setIsDevSession] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("verita_email="));
    setIsDevSession(Boolean(cookie));
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-border-subtle bg-surface/90 backdrop-blur ${
        scrolled ? "shadow-card" : ""
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 md:h-16 md:px-6">
        <div className="flex items-center gap-6">
          <Link href="/marketplace" className="text-lg font-semibold">
            Verita
          </Link>
          {isDevSession ? (
            <span className="rounded-full border border-border-subtle bg-surface-muted px-2 py-0.5 text-[11px] uppercase tracking-wide text-text-secondary">
              Dev Mode
            </span>
          ) : null}
          <RoleLinks />
        </div>
        <div className="flex items-center gap-3">
          <AuthControls />
        </div>
      </div>
    </header>
  );
}
