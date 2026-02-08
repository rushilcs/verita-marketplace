# Verita Marketplace

## Overview
Verita Marketplace is a v1 marketplace experience for talents and ops, built with Next.js App Router, TypeScript, Tailwind, shadcn/ui, and Supabase (production) or a dev-only auth/data mode (local).

### Key Features
- Row-based marketplace list with filters, pagination, and sort options.
- Opportunity detail pages with apply flow and status-aware CTAs.
- Talent application status dashboard with step-based status bar.
- Ops portal to create, update, pause/resume, and delete opportunities.
- Talent profiles with resume upload, domain skills, and region preferences.
- Best-match default sorting based on profile domain skills and region.
- Light theme by default with dark mode toggle.

## Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` (see template below).
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.
5. For dev auth mode, go to `/dev/sign-in`.

## Supabase Auth Settings (Production)
- Providers: Email enabled
- Confirm email: enabled
- Magic link UX: not used in app (email + password only)
- Site URL: `http://localhost:3000` (local)
- Redirect URLs:
  - `http://localhost:3000/auth/callback`
  - `https://<production-domain>/auth/callback`
- Env vars:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `OPS_ALLOWLIST_EMAILS` (comma-separated)
  - `OPS_ALLOWED_DOMAINS` (comma-separated, default: `verita.ai`)

## Ops Allowlist Settings (Required)
Set these Postgres settings in Supabase SQL editor (adjust values as needed):
```
alter database postgres set app.ops_domains = 'verita.ai';
alter database postgres set app.ops_allowlist_emails = 'ops@verita.ai';
```

## Local Env
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=""
NEXT_PUBLIC_SUPABASE_ANON_KEY=""
OPS_ALLOWLIST_EMAILS=""
OPS_ALLOWED_DOMAINS="verita.ai"
```

## DEV AUTH MODE
Dev auth bypasses Supabase and uses a local JSON store.

- Start at `/dev/sign-in`
- Enter email + choose role (Talent/Ops)
- Session is stored in cookies:
  - `verita_email`, `verita_role`, `verita_user_id`
- Profiles persist in `data/dev-profiles.json`
- Applications persist in `data/dev-applications.json`
- Opportunities persist in `data/dev-opportunities.json`

Use `/profile` to edit your profile (name, resume file, domain skills, region).