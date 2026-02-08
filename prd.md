# PRD: Verita Marketplace

## Context
As Verita scales, we need a structured way for talents to discover, understand, and apply to available opportunities on the platform.

Currently, opportunities are shared manually or through fragmented channels. This makes discovery harder for talents and increases operational overhead for the team.

The Marketplace page will act as a central discovery layer where talents can:
- Browse available roles and projects
- Understand pay, requirements, and demand
- Apply with clear visibility into next steps

---

## Problem
- Talents don’t have a single place to explore available opportunities
- Discovery is not personalized or structured
- Talents often apply without clarity on:
  - Pay
  - Time commitment
  - What happens after applying
- Ops team has limited visibility into application intent and funnel health

---

## Goals
- Create a clean, simple marketplace for talents to explore opportunities
- Reduce confusion and unnecessary back-and-forth during applications
- Improve application completion rate
- Give Ops better visibility into supply, demand, and talent interest

---

## Users

### Talent
- Wants to quickly find relevant opportunities
- Needs clarity on pay, effort, and requirements
- Wants to know application status

### Ops / Talent Success
- Wants to publish and manage opportunities easily
- Needs visibility into applications and interest
- Wants to reduce manual follow-ups

---

## High-Level Flow
1. Talent logs into Verita
2. Lands on Marketplace / Explore page
3. Browses or searches opportunities
4. Clicks an opportunity to view details
5. Applies
6. Sees application progress and next steps

---

## Marketplace (Explore Page)

Each opportunity should display:
- Role / Opportunity name
- Pay range (hourly or fixed)
- Type (Hourly / Contract / Project-based)
- Remote / Region (if applicable)
- High-level tag (e.g. “High demand”, “New”, “Ongoing”)
- CTA: Apply

Optional fields:
- Number of talents hired recently
- Estimated weekly hours

---

## Filters
- Role type (Annotation, QA, Expert, etc.)
- Pay range
- Commitment type (Hourly / Fixed)
- Skill / domain

---

## Sorting Options
- Best match (default)
- Newest
- Highest pay

---

## Opportunity Detail Page

When a talent clicks an opportunity, they should see:

### Core Information
- Role title
- Pay range
- Contract type
- Expected weekly hours (rough range)
- Short description of the work

### Requirements
- Skills or background needed
- Tools or software expectations
- Eligibility constraints (if any)

### What Happens After Applying
Clear, simple steps:
1. Resume review
2. Interview or assessment
3. Onboarding steps

This section is critical for setting expectations early.

---

## Apply Flow
- Single primary CTA: **Apply**
- If resume already exists → reuse it
- If no resume exists → prompt upload
- Application should feel lightweight and fast

After applying:
- Show confirmation message
- Redirect to Application Status section

---

## Application Status

Talents should be able to see:
- Applied
- Under review
- Interview pending
- Accepted / Rejected

This reduces unnecessary pings to Ops.

---

## SPL / Ops View

Ops should be able to:
- Create and publish opportunities
- Set:
  - Title
  - Pay range
  - Requirements
  - Visibility (public / limited)
- View:
  - Number of applications
  - Application status per talent

Advanced controls can be added later.

---

## Edge Cases
- Talent applies to multiple opportunities
- Talent reapplies after rejection
- Opportunity is paused or closed
- Opportunity requirements change mid-way

---

## Metrics to Track
- Marketplace page visits
- Apply click-through rate
- Application completion rate
- Drop-offs during application
- Time from apply → decision

---

## Open Questions
- Do we allow auto-apply for repeat talents?
- Do we cap applications per talent?
- How do we surface “best fit” opportunities over time?
- Should rejected talents see feedback or just status?

---

## Future Improvements
- Personalized recommendations
- Invite-only opportunities
- Skill-based matching
- Talent bookmarks / saved roles
- Application analytics dashboard


---

## V1 Scope Boundaries

### In Scope (V1)
- Talent-facing marketplace (browse + view opportunities)
- Row-based opportunity list
- Opportunity detail page
- Lightweight apply flow
- Application status dashboard (talent)
- Ops/SPL CRUD for opportunities
- Basic application status management
- Light theme default + dark mode toggle

### Out of Scope (V1)
- Personalized recommendations
- Auto-apply
- Messaging between talent and ops
- Email or notification system
- Payments, contracts, or invoicing
- Rejection feedback
- ML-based matching
- Analytics dashboards (events only)

---

## Tech Stack & Constraints

- Frontend: Next.js (App Router), React, TypeScript
- Styling: Tailwind CSS
- Components: shadcn/ui
- Backend: Supabase (Postgres + Auth + Storage)
- ORM: Supabase client (no Prisma)
- Auth: Supabase Auth (assume logged-in user)
- Deployment: Vercel

---

## Core Data Models (Initial)

### User (auth.users + profile table)
- id (uuid)
- role (talent | ops)
- name
- email
- resume_url (nullable)

### Opportunity
- id
- title
- description
- pay_min
- pay_max
- pay_type (hourly | fixed)
- commitment_type (hourly | contract | project)
- estimated_hours_min
- estimated_hours_max
- tags (text[])
- status (active | paused | closed)
- visibility (public | limited)
- created_at

### Application
- id
- user_id
- opportunity_id
- status (applied | under_review | interview | accepted | rejected)
- created_at
- updated_at

---

## Permissions & Access Control

- Talent:
  - Can browse marketplace
  - Can view opportunity details
  - Can apply to opportunities
  - Can view only their own applications
- Ops:
  - Can create, edit, pause, and close opportunities
  - Can view all applications
  - Can update application status
- Ops cannot apply to opportunities

---

## Application Status Transitions

- applied → under_review
- under_review → interview
- interview → accepted | rejected

Rules:
- Closed opportunities do not accept new applications
- Existing applications remain visible after closure

---

## UX Constraints

- Apply flow must be 1–2 clicks max
- No modal-heavy flows
- No page reloads for filtering
- Status must always be visible to the talent
- Empty states must be explicit and friendly

---

## Copy & Tone Guidelines

- Clear and professional
- No marketing language
- No false urgency
- Short, direct sentences

Example:
“Thanks for applying. We’ll review your application and update your status here.”

---

## Analytics Events (Track Only)

- marketplace_viewed
- opportunity_clicked
- apply_clicked
- application_submitted
- application_status_changed

---

## Explicit Non-Goals

- No recommendation engine
- No ranking algorithms
- No messaging system
- No email automation
- No admin analytics UI