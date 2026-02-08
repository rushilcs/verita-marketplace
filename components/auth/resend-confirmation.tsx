"use client";

import * as React from "react";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ResendConfirmation() {
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onResend = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setIsSubmitting(true);
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.auth.resend({
      type: "signup",
      email
    });
    setIsSubmitting(false);

    if (error) {
      setMessage("Unable to resend confirmation. Please try again.");
      return;
    }

    setMessage("Confirmation email sent. Check your inbox.");
  };

  return (
    <form onSubmit={onResend} className="space-y-3">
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
      <Button type="submit" variant="secondary" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Resend Confirmation Email"}
      </Button>
      {message ? <p className="text-xs text-text-secondary">{message}</p> : null}
    </form>
  );
}
