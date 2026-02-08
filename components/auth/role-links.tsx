"use client";

import * as React from "react";
import Link from "next/link";

export function RoleLinks() {
  const [role, setRole] = React.useState<"talent" | "ops" | null>(null);

  React.useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("verita_role="));
    if (!cookie) {
      setRole(null);
      return;
    }
    const value = cookie.split("=")[1];
    setRole(value === "ops" ? "ops" : "talent");
  }, []);

  return (
    <nav className="flex items-center gap-4 text-sm text-text-secondary">
      <Link href="/marketplace" className="hover:text-text-primary">
        Marketplace
      </Link>
      {role === "talent" ? (
        <Link href="/applications" className="hover:text-text-primary">
          Applications
        </Link>
      ) : null}
      {role === "ops" ? (
        <Link href="/ops/opportunities" className="hover:text-text-primary">
          Ops
        </Link>
      ) : null}
    </nav>
  );
}
