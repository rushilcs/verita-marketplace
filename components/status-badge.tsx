import { Badge } from "@/components/ui/badge";

type ApplicationStatus =
  | "applied"
  | "under_review"
  | "interview"
  | "accepted"
  | "rejected";

const statusMap: Record<
  ApplicationStatus,
  { label: string; variant: "neutral" | "indigo" | "blue" | "green" | "gray" }
> = {
  applied: { label: "Applied", variant: "neutral" },
  under_review: { label: "Under Review", variant: "indigo" },
  interview: { label: "Interview", variant: "blue" },
  accepted: { label: "Accepted", variant: "green" },
  rejected: { label: "Rejected", variant: "gray" }
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const config = statusMap[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
