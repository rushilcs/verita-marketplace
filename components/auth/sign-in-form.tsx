"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [message, setMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setIsSubmitting(true);
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setIsSubmitting(false);

    if (error) {
      const lowered = error.message.toLowerCase();
      if (lowered.includes("confirm")) {
        setMessage("Please confirm your email before signing in.");
      } else {
        setMessage("Invalid email or password.");
      }
      return;
    }

    const userId = data.user?.id;
    if (!userId) {
      setMessage("Unable to sign in. Please try again.");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (!profile) {
      setMessage("Account not ready yet. Please try again.");
      return;
    }

    router.push(profile.role === "ops" ? "/ops/opportunities" : "/marketplace");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="space-y-2">
        <Label>Email</Label>
        <Input
          type="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>
      <label className="space-y-2">
        <Label>Password</Label>
        <Input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Signing In..." : "Sign In"}
      </Button>
      {message ? <p className="text-xs text-text-secondary">{message}</p> : null}
    </form>
  );
}
