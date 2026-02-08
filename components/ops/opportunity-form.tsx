"use client";

import * as React from "react";
import { useFormState, useFormStatus } from "react-dom";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type OpportunityFormProps = {
  action: (formData: FormData) => Promise<{ success?: boolean; error?: string }>;
  defaultValues?: {
    title?: string;
    description?: string;
    pay_min?: number | null;
    pay_max?: number | null;
    pay_type?: string;
    commitment_type?: string;
    estimated_hours_min?: number | null;
    estimated_hours_max?: number | null;
    tags?: string[] | null;
    status?: string;
    visibility?: string;
    location?: string | null;
    role_type?: string | null;
    highlight_tag?: string | null;
    is_priority?: boolean;
  };
  submitLabel: string;
};

export function OpportunityForm({
  action,
  defaultValues,
  submitLabel
}: OpportunityFormProps) {
  const [state, formAction] = useFormState(
    async (_prev, formData) => action(formData),
    {}
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <Label>Title</Label>
          <Input name="title" defaultValue={defaultValues?.title ?? ""} required />
        </label>
        <label className="space-y-2">
          <Label>Role Type</Label>
          <Input
            name="role_type"
            placeholder="Annotation, QA, Expert"
            defaultValue={defaultValues?.role_type ?? ""}
            list="role-type-options"
          />
          <datalist id="role-type-options">
            <option value="annotation" />
            <option value="qa" />
            <option value="expert" />
          </datalist>
        </label>
      </div>
      <label className="space-y-2">
        <Label>Description</Label>
        <Textarea
          name="description"
          defaultValue={defaultValues?.description ?? ""}
          required
        />
      </label>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-2">
          <Label>Pay Min</Label>
          <Input
            type="number"
            name="pay_min"
            defaultValue={defaultValues?.pay_min ?? ""}
          />
        </label>
        <label className="space-y-2">
          <Label>Pay Max</Label>
          <Input
            type="number"
            name="pay_max"
            defaultValue={defaultValues?.pay_max ?? ""}
          />
        </label>
        <label className="space-y-2">
          <Label>Pay Type</Label>
          <Input
            name="pay_type"
            defaultValue={defaultValues?.pay_type ?? "hourly"}
            list="pay-type-options"
          />
          <datalist id="pay-type-options">
            <option value="hourly" />
            <option value="fixed" />
          </datalist>
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-2">
          <Label>Commitment Type</Label>
          <Input
            name="commitment_type"
            defaultValue={defaultValues?.commitment_type ?? "hourly"}
            list="commitment-options"
          />
          <datalist id="commitment-options">
            <option value="hourly" />
            <option value="contract" />
            <option value="project" />
          </datalist>
        </label>
        <label className="space-y-2">
          <Label>Hours Min</Label>
          <Input
            type="number"
            name="estimated_hours_min"
            defaultValue={defaultValues?.estimated_hours_min ?? ""}
          />
        </label>
        <label className="space-y-2">
          <Label>Hours Max</Label>
          <Input
            type="number"
            name="estimated_hours_max"
            defaultValue={defaultValues?.estimated_hours_max ?? ""}
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-2">
          <Label>Location</Label>
          <Input
            name="location"
            placeholder="Remote / Region"
            defaultValue={defaultValues?.location ?? ""}
            list="location-options"
          />
          <datalist id="location-options">
            <option value="Remote" />
            <option value="North America" />
            <option value="Europe" />
            <option value="Asia-Pacific" />
          </datalist>
        </label>
        <label className="space-y-2">
          <Label>Status</Label>
          <Input
            name="status"
            defaultValue={defaultValues?.status ?? "active"}
            list="status-options"
          />
          <datalist id="status-options">
            <option value="active" />
            <option value="paused" />
            <option value="closed" />
          </datalist>
        </label>
        <label className="space-y-2">
          <Label>Visibility</Label>
          <Input
            name="visibility"
            defaultValue={defaultValues?.visibility ?? "public"}
            list="visibility-options"
          />
          <datalist id="visibility-options">
            <option value="public" />
            <option value="limited" />
          </datalist>
        </label>
      </div>
      <label className="space-y-2">
        <Label>Highlight Tag</Label>
        <Input
          name="highlight_tag"
          placeholder="High Demand, New, Ongoing"
          defaultValue={defaultValues?.highlight_tag ?? ""}
          list="highlight-options"
        />
        <datalist id="highlight-options">
          <option value="High demand" />
          <option value="New" />
          <option value="Ongoing" />
        </datalist>
      </label>
      <label className="flex items-center gap-2 text-sm text-text-secondary">
        <input
          type="checkbox"
          name="is_priority"
          defaultChecked={Boolean(defaultValues?.is_priority)}
        />
        High Priority (Pin To Top)
      </label>
      <label className="space-y-2">
        <Label>Tags (Comma-Separated)</Label>
        <Input
          name="tags"
          defaultValue={defaultValues?.tags?.join(", ") ?? ""}
        />
      </label>
      <SaveRow label={submitLabel} saved={state?.success} />
    </form>
  );
}

function SaveRow({ label, saved }: { label: string; saved?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <div className="flex items-center gap-3">
      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : saved ? "Saved" : label}
      </Button>
      {saved ? <span className="text-xs text-success">Saved!</span> : null}
    </div>
  );
}
