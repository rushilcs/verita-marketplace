"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";

type ResumePreviewProps = {
  filename: string | null;
};

export function ResumePreview({ filename }: ResumePreviewProps) {
  if (!filename) {
    return <p className="text-sm text-text-secondary">No resume on file.</p>;
  }

  const url = `/dev/resumes/${filename}`;
  const downloadUrl = `/dev/resumes/${filename}?download=1`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary" size="sm">
            View resume
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Resume</DialogTitle>
          </DialogHeader>
          <iframe
            src={url}
            className="h-[70vh] w-full rounded-md border border-border-subtle"
            title="Resume preview"
          />
          <div className="flex justify-end">
            <Button asChild size="sm">
              <a href={downloadUrl}>Download PDF</a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Button variant="ghost" size="sm" asChild>
        <a href={downloadUrl}>Download PDF</a>
      </Button>
    </div>
  );
}
