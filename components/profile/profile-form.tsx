"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useFormState, useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Panel } from "@/components/ui/panel";
import { saveDevProfile } from "@/lib/actions/devProfile";

type ProfileFormProps = {
  email: string;
  fullName: string;
  resumeOriginalName: string | null;
  resumeFilename: string | null;
  resumeUploadedAt: string | null;
  domainSkills: string[];
  region: string[];
};

type SaveState = { success?: boolean; error?: string };

function SubmitButton({ saved }: { saved?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <div className="flex items-center gap-3">
      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : saved ? "Saved" : "Save Profile"}
      </Button>
      {saved ? <span className="text-xs text-success">Saved!</span> : null}
    </div>
  );
}

const domainOptions = [
  { label: "Annotation", value: "annotation" },
  { label: "QA", value: "qa" },
  { label: "Expert", value: "expert" },
  { label: "NLP", value: "nlp" },
  { label: "Vision", value: "vision" },
  { label: "Safety", value: "safety" },
  { label: "Finance", value: "finance" },
  { label: "Healthcare", value: "healthcare" },
  { label: "Review", value: "review" }
];

const regionOptions = [
  { label: "Remote", value: "Remote" },
  { label: "US", value: "US" },
  { label: "Canada", value: "Canada" },
  { label: "LATAM", value: "LATAM" },
  { label: "EMEA", value: "EMEA" },
  { label: "APAC", value: "APAC" }
];

export function ProfileForm({
  email,
  fullName,
  resumeFilename,
  resumeOriginalName,
  resumeUploadedAt,
  domainSkills,
  region
}: ProfileFormProps) {
  const router = useRouter();
  const [state, formAction] = useFormState<SaveState, FormData>(
    async (_prev, formData) => saveDevProfile(formData),
    {}
  );
  React.useEffect(() => {
    if (state?.success) {
      router.refresh();
    }
  }, [router, state?.success]);

  return (
    <Panel className="p-6">
      <form
        id="profile-form"
        action={formAction}
        encType="multipart/form-data"
        className="space-y-4"
      >
      <label className="space-y-2">
        <Label>Email</Label>
        <Input value={email} readOnly />
      </label>
      <label className="space-y-2">
        <Label>Full Name</Label>
        <Input name="full_name" defaultValue={fullName} placeholder="Jane Doe" />
      </label>
      <label className="space-y-2" id="resume-upload">
        <Label>Resume (PDF)</Label>
        <Input name="resume_file" type="file" accept="application/pdf" />
        {resumeFilename ? (
          <div className="text-xs text-text-secondary">
            <p>Current Resume File: {resumeOriginalName ?? resumeFilename}</p>
            {resumeUploadedAt ? (
              <p>
                Uploaded On{" "}
                {new Date(resumeUploadedAt).toLocaleString()}
              </p>
            ) : null}
          </div>
        ) : null}
      </label>
      <div className="space-y-2">
        <Label>Domain Skills</Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {domainOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-sm text-text-secondary"
            >
              <input
                type="checkbox"
                name="domain_skills"
                value={option.value}
                defaultChecked={domainSkills.includes(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label>Region</Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {regionOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-sm text-text-secondary"
            >
              <input
                type="checkbox"
                name="region"
                value={option.value}
                defaultChecked={region.includes(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>
      {state?.error ? (
        <p className="text-xs text-danger">{state.error}</p>
      ) : null}
        <SubmitButton saved={state?.success} />
      </form>
    </Panel>
  );
}
