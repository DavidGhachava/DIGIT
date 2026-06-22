import { CheckCircle2, PlayCircle, UserRoundCheck } from "lucide-react";
import { assignWorkerFromJob, setJobStatus } from "@/app/[locale]/jobs/[jobId]/actions";
import { Button } from "@/components/ui/button";

export type DetailWorkerOption = {
  id: string;
  full_name: string | null;
  phone: string | null;
};

export function JobActionsPanel({
  locale,
  jobId,
  isStaff,
  isAssignedWorker,
  workers,
}: {
  locale: string;
  jobId: string;
  isStaff: boolean;
  isAssignedWorker: boolean;
  workers: DetailWorkerOption[];
}) {
  const canAssign = isStaff && workers.length > 0;

  return (
    <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[#14211f]">Actions</h2>
      {isStaff ? (
        <form action={assignWorkerFromJob} className="mt-4 grid gap-2">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="job_id" value={jobId} />
          <select
            name="worker_id"
            disabled={!canAssign}
            defaultValue=""
            className="h-11 w-full rounded-lg border border-emerald-100 bg-white px-3 text-sm text-[#14211f] outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500"
          >
            <option value="" disabled>
              {workers.length ? "Select verified worker" : "No approved workers yet"}
            </option>
            {workers.map((worker) => (
              <option key={worker.id} value={worker.id}>
                {worker.full_name ?? "Unnamed worker"} {worker.phone ? `(${worker.phone})` : ""}
              </option>
            ))}
          </select>
          <Button type="submit" disabled={!canAssign}>
            <UserRoundCheck size={16} />
            Assign worker
          </Button>
        </form>
      ) : null}
      <div className="mt-4 grid gap-2">
        {(isStaff || isAssignedWorker) ? (
          <>
            <form action={setJobStatus}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="job_id" value={jobId} />
              <input type="hidden" name="status" value="IN_PROGRESS" />
              <Button type="submit" variant="secondary" className="w-full">
                <PlayCircle size={16} />
                Mark in progress
              </Button>
            </form>
            <form action={setJobStatus}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="job_id" value={jobId} />
              <input type="hidden" name="status" value="COMPLETED" />
              <Button type="submit" variant="secondary" className="w-full">
                <CheckCircle2 size={16} />
                Mark completed
              </Button>
            </form>
          </>
        ) : (
          <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
            Status actions appear for managers and the assigned worker.
          </p>
        )}
      </div>
    </section>
  );
}
