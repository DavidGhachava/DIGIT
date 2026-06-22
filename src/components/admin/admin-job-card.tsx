import { UserRoundCheck } from "lucide-react";
import { assignWorker, updateJobStatus } from "@/app/[locale]/admin/actions";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button, LinkButton } from "@/components/ui/button";

export type AdminJob = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  location: string;
  contact_phone: string | null;
  created_at: string;
};

export type WorkerOption = {
  id: string;
  full_name: string | null;
  phone: string | null;
};

export function AdminJobCard({
  job,
  workers,
  locale,
}: {
  job: AdminJob;
  workers: WorkerOption[];
  locale: string;
}) {
  const hasWorkers = workers.length > 0;

  return (
    <article className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#14211f]">{job.title}</h3>
          <p className="mt-1 text-sm text-[#5d706b]">
            {job.category.replaceAll("_", " ")} · {job.location} · {new Date(job.created_at).toLocaleDateString()}
          </p>
        </div>
        <StatusBadge status={job.status} />
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#5d706b]">{job.description}</p>
      {job.contact_phone ? (
        <p className="mt-3 text-sm text-[#5d706b]">
          Phone:{" "}
          <a className="font-semibold text-[#0f8f72] underline" href={`tel:${job.contact_phone}`}>
            {job.contact_phone}
          </a>
        </p>
      ) : null}
      <div className="mt-5 grid gap-3 md:grid-cols-[auto_1fr]">
        <form action={updateJobStatus}>
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="job_id" value={job.id} />
          <input type="hidden" name="status" value="UNDER_REVIEW" />
          <Button type="submit" variant="secondary" className="w-full">
            Mark under review
          </Button>
        </form>
        <form action={assignWorker} className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="job_id" value={job.id} />
          <select
            name="worker_id"
            className="h-11 w-full rounded-lg border border-emerald-100 bg-white px-3 text-sm text-[#14211f] outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500"
            defaultValue=""
            disabled={!hasWorkers}
          >
            <option value="" disabled>
              {hasWorkers ? "Select verified worker" : "No verified workers yet"}
            </option>
            {workers.map((worker) => (
              <option key={worker.id} value={worker.id}>
                {worker.full_name ?? "Unnamed worker"} {worker.phone ? `(${worker.phone})` : ""}
              </option>
            ))}
          </select>
          <Button type="submit" disabled={!hasWorkers}>
            <UserRoundCheck size={16} />
            Assign
          </Button>
        </form>
      </div>
      {!hasWorkers ? (
        <p className="mt-3 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          You need at least one approved worker before assigning jobs. Use the worker application flow first.
        </p>
      ) : null}
      <LinkButton href={`/${locale}/jobs/${job.id}`} className="mt-4">
        Open job workspace
      </LinkButton>
    </article>
  );
}
