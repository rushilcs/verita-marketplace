import Link from "next/link";

import { MarketplaceFilters } from "@/components/marketplace-filters";
import { OpportunityList } from "@/components/opportunity-list";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { listApplicationsByUser } from "@/lib/devApplications";
import { listOpportunities } from "@/lib/devOpportunities";
import { getProfileByEmail } from "@/lib/devProfiles";
import { requireDevSession } from "@/lib/devSession";

type MarketplacePageProps = {
  searchParams: {
    q?: string;
    role?: string;
    pay?: string;
    commitment?: string;
    skill?: string;
    sort?: string;
    page?: string;
  };
};

export default async function MarketplacePage({
  searchParams
}: MarketplacePageProps) {
  const session = requireDevSession();
  const all = await listOpportunities();
  const profile = await getProfileByEmail(session.email);
  const applications = await listApplicationsByUser(session.userId);
  const appliedIds = new Set(
    applications.map((application) => application.opportunity_id)
  );
  let data = all.filter(
    (opportunity) =>
      opportunity.status === "active" && opportunity.visibility === "public"
  );

  if (searchParams.q) {
    const term = searchParams.q.toLowerCase();
    data = data.filter(
      (opportunity) =>
        opportunity.title.toLowerCase().includes(term) ||
        opportunity.description.toLowerCase().includes(term)
    );
  }

  const roleFilters = (searchParams.role ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (roleFilters.length) {
    data = data.filter((opportunity) =>
      roleFilters.includes(opportunity.role_type ?? "")
    );
  }

  const commitmentFilters = (searchParams.commitment ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (commitmentFilters.length) {
    data = data.filter((opportunity) =>
      commitmentFilters.includes(opportunity.commitment_type)
    );
  }

  const skillFilters = (searchParams.skill ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (skillFilters.length) {
    data = data.filter(
      (opportunity) =>
        opportunity.tags?.some((tag) => skillFilters.includes(tag)) ?? false
    );
  }

  const payFilters = (searchParams.pay ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const payOptionsCount = 5;
  if (payFilters.length && payFilters.length < payOptionsCount) {
    data = data.filter((opportunity) => {
      const payMin = opportunity.pay_min ?? 0;
      const payMax = opportunity.pay_max ?? 0;
      return payFilters.some((filter) => {
        switch (filter) {
          case "0-40":
            return payMin <= 40 && payMax >= 0 && opportunity.pay_type === "hourly";
          case "40-80":
            return payMin <= 80 && payMax >= 40 && opportunity.pay_type === "hourly";
          case "80+":
            return payMax >= 80 && opportunity.pay_type === "hourly";
          case "800-1200":
            return payMin <= 1200 && payMax >= 800 && opportunity.pay_type === "fixed";
          case "1200+":
            return payMax >= 1200 && opportunity.pay_type === "fixed";
          default:
            return true;
        }
      });
    });
  }

  const sort = searchParams.sort ?? "best";
  const prioritySort = (a: typeof data[number], b: typeof data[number]) => {
    if (a.is_priority === b.is_priority) return 0;
    return a.is_priority ? -1 : 1;
  };
  const profileSkills = new Set(profile?.domain_skills ?? []);
  const profileRegions = new Set(
    (profile?.region ?? []).map((region) => region.toLowerCase())
  );
  const scoreMatch = (opportunity: (typeof data)[number]) => {
    let score = 0;
    if (opportunity.tags?.length) {
      score += opportunity.tags.filter((tag) => profileSkills.has(tag)).length;
    }
    const location = opportunity.location?.toLowerCase() ?? "";
    if (location && profileRegions.has(location)) {
      score += 2;
    }
    if (location === "remote" && profileRegions.has("remote")) {
      score += 2;
    }
    return score;
  };

  if (sort === "pay_desc") {
    data = [...data].sort((a, b) => {
      const priority = prioritySort(a, b);
      if (priority !== 0) return priority;
      return (b.pay_max ?? 0) - (a.pay_max ?? 0);
    });
  } else if (sort === "pay_asc") {
    data = [...data].sort((a, b) => {
      const priority = prioritySort(a, b);
      if (priority !== 0) return priority;
      return (a.pay_min ?? 0) - (b.pay_min ?? 0);
    });
  } else if (sort === "date") {
    data = [...data].sort((a, b) => {
      const priority = prioritySort(a, b);
      if (priority !== 0) return priority;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  } else {
    data = [...data].sort((a, b) => {
      const priority = prioritySort(a, b);
      if (priority !== 0) return priority;
      const score = scoreMatch(b) - scoreMatch(a);
      if (score !== 0) return score;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }

  const pageSize = 10;
  const page = Math.max(1, Number(searchParams.page ?? 1));
  const total = data.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, total);
  const pageData = data.slice(startIndex, endIndex);
  const rangeLabel = `${startIndex + 1} - ${endIndex} of ${total}`;

  const buildPageHref = (nextPage: number) => {
    const params = new URLSearchParams();
    if (searchParams.q) params.set("q", searchParams.q);
    if (searchParams.role) params.set("role", searchParams.role);
    if (searchParams.pay) params.set("pay", searchParams.pay);
    if (searchParams.commitment) params.set("commitment", searchParams.commitment);
    if (searchParams.skill) params.set("skill", searchParams.skill);
    if (searchParams.sort) params.set("sort", searchParams.sort);
    params.set("page", String(nextPage));
    return `/marketplace?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketplace"
        description="Browse active opportunities and apply in a few clicks."
      />
      <MarketplaceFilters />
      <div className="flex items-center justify-between text-xs text-text-secondary">
        <span>{rangeLabel}</span>
        <div className="flex items-center gap-2">
          <Link
            href={buildPageHref(Math.max(1, currentPage - 1))}
            className={`rounded-md border border-border-subtle px-2 py-1 ${
              currentPage === 1 ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Previous
          </Link>
          <Link
            href={buildPageHref(Math.min(totalPages, currentPage + 1))}
            className={`rounded-md border border-border-subtle px-2 py-1 ${
              currentPage === totalPages ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Next
          </Link>
        </div>
      </div>
      {pageData.length === 0 ? (
        <EmptyState
          title="No Opportunities Yet"
          description="Check back soon for new roles and projects."
        />
      ) : (
        <OpportunityList opportunities={pageData} appliedIds={appliedIds} />
      )}
      <div className="flex items-center justify-between text-xs text-text-secondary">
        <span>{rangeLabel}</span>
        <div className="flex items-center gap-2">
          <Link
            href={buildPageHref(Math.max(1, currentPage - 1))}
            className={`rounded-md border border-border-subtle px-2 py-1 ${
              currentPage === 1 ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Previous
          </Link>
          <Link
            href={buildPageHref(Math.min(totalPages, currentPage + 1))}
            className={`rounded-md border border-border-subtle px-2 py-1 ${
              currentPage === totalPages ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Next
          </Link>
        </div>
      </div>
    </div>
  );
}
