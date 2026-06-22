# DIGIT

Batumi-first IT service dispatch platform.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth, Postgres, Storage, RLS
- Framer Motion
- Lucide icons

## Current Flow

- `/en` and `/ka` localized entry points
- Google login button wired for Supabase OAuth
- User issue posting screen
- Worker application screen
- Manager dashboard preview
- Supabase SQL schema with roles, jobs, images, worker applications, messages, and RLS policies

## Setup

1. Create a free Supabase project.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
   - If only the final storage line fails because it was run by itself, run `supabase/storage-bucket.sql`.
3. Enable Google provider in Supabase Auth.
4. Copy `.env.example` to `.env.local`.
5. Fill:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

6. Run:

```bash
npm run dev
```

## Current Supabase Migrations

If you already ran the first schema, also run these when added:

```sql
-- supabase/add-job-contact-phone.sql
alter table public.jobs
add column if not exists contact_phone text;
```

```sql
-- supabase/harden-job-updates.sql
drop policy if exists "assigned workers can progress jobs" on public.jobs;

create policy "assigned workers can progress jobs"
on public.jobs for update
using (
  worker_id = auth.uid()
  and status in ('ASSIGNED', 'IN_PROGRESS')
)
with check (
  worker_id = auth.uid()
  and status in ('IN_PROGRESS', 'COMPLETED')
);
```

## Deployment Notes

For Vercel:

1. Push this project to GitHub.
2. Import the repo in Vercel.
3. Add environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

4. In Supabase Auth URL configuration, add the Vercel domain:

```txt
Site URL: https://your-domain.vercel.app
Redirect URL: https://your-domain.vercel.app/**
```

5. In Google Cloud OAuth, add the production Supabase callback URL if needed:

```txt
https://zkkmpsnqmyxnrlfxejpe.supabase.co/auth/v1/callback
```

## Design Direction

- Marketplace trust and posting flow inspired by Upwork.
- Operational dashboard clarity inspired by Linear-style product tooling.
- Componentized React/Tailwind approach compatible with 21st.dev and shadcn-style blocks.
