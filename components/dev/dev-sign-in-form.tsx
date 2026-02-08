"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function DevSignInForm() {
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<"talent" | "ops">("talent");

  return (
    <form action="/dev/session/start" method="post" className="space-y-4">
      <label className="space-y-2">
        <Label>Email</Label>
        <Input
          type="email"
          placeholder="dev@verita.ai"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>
      <div className="space-y-2">
        <Label>Role</Label>
        <RadioGroup
          value={role}
          onValueChange={(value) => setRole(value as "talent" | "ops")}
          className="flex gap-6"
        >
          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <RadioGroupItem value="talent" />
            Talent
          </label>
          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <RadioGroupItem value="ops" />
            Ops
          </label>
        </RadioGroup>
        <input type="hidden" name="role" value={role} />
      </div>
      <div className="flex flex-col gap-2 md:flex-row">
        <Button type="submit" className="w-full md:w-auto">
          Continue
        </Button>
        <Button
          type="button"
          variant="secondary"
          formAction="/dev/session/clear"
          formMethod="post"
          className="w-full md:w-auto"
        >
          Clear Session
        </Button>
      </div>
    </form>
  );
}
