"use client";

import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@/types/supabase";

export function getSupabaseBrowserClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    {
      cookies: {
        get(name) {
          if (typeof document === "undefined") return undefined;
          const match = document.cookie
            .split("; ")
            .find((row) => row.startsWith(`${name}=`));
          return match ? decodeURIComponent(match.split("=")[1]) : undefined;
        },
        set(name, value, options) {
          if (typeof document === "undefined") return;
          const maxAge = options?.maxAge ? `; max-age=${options.maxAge}` : "";
          const expires = options?.expires
            ? `; expires=${options.expires.toUTCString()}`
            : "";
          const path = `; path=${options?.path ?? "/"}`;
          const sameSite = options?.sameSite
            ? `; samesite=${options.sameSite}`
            : "; samesite=lax";
          const secure = options?.secure ? "; secure" : "";
          document.cookie = `${name}=${encodeURIComponent(value)}${maxAge}${expires}${path}${sameSite}${secure}`;
        },
        remove(name, options) {
          if (typeof document === "undefined") return;
          const path = `; path=${options?.path ?? "/"}`;
          document.cookie = `${name}=; max-age=0${path}`;
        }
      }
    }
  );
}
