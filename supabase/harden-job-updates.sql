-- Tighten job update rules for production-style security.
-- Staff can still manage jobs. Assigned workers can only set active/completed status
-- on jobs already assigned to them; they cannot assign jobs to themselves.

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
