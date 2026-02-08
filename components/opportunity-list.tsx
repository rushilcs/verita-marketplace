import { OpportunityRow } from "@/components/opportunity-row";
import { Panel } from "@/components/ui/panel";

type OpportunityListProps = {
  opportunities: Array<{
    id: string;
    title: string;
    description: string;
    tags: string[] | null;
    highlight_tag: string | null;
    role_type: string | null;
    pay_min: number | null;
    pay_max: number | null;
    pay_type: "hourly" | "fixed";
    commitment_type: "hourly" | "contract" | "project";
    estimated_hours_min: number | null;
    estimated_hours_max: number | null;
    location: string | null;
  }>;
  appliedIds: Set<string>;
};

export function OpportunityList({ opportunities, appliedIds }: OpportunityListProps) {
  return (
    <Panel className="overflow-hidden before:left-1">
      <div className="hidden grid-cols-[2.4fr_1fr_0.8fr_0.8fr_auto] gap-3 border-b border-border-subtle px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-text-muted md:grid">
        <span>Role</span>
        <span>Tags</span>
        <span>Pay</span>
        <span>Hours</span>
        <span className="text-right">Apply</span>
      </div>
      {opportunities.map((opportunity) => (
        <OpportunityRow
          key={opportunity.id}
          id={opportunity.id}
          title={opportunity.title}
          description={opportunity.description}
          tags={opportunity.tags}
          primaryTag={opportunity.role_type}
          highLevelTag={opportunity.highlight_tag}
          payMin={opportunity.pay_min}
          payMax={opportunity.pay_max}
          payType={opportunity.pay_type}
          commitmentType={opportunity.commitment_type}
          hoursMin={opportunity.estimated_hours_min}
          hoursMax={opportunity.estimated_hours_max}
          location={opportunity.location}
          applied={appliedIds.has(opportunity.id)}
        />
      ))}
    </Panel>
  );
}
