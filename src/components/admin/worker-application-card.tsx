import { Check, X } from "lucide-react";
import { reviewWorkerApplication } from "@/app/[locale]/admin/actions";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";

export type AdminWorkerApplication = {
  id: string;
  user_id: string;
  skills: string[];
  experience: string;
  portfolio_url: string | null;
  status: string;
  created_at: string;
};

export function WorkerApplicationCard({
  application,
  locale,
  canPromote,
  currentUserId,
}: {
  application: AdminWorkerApplication;
  locale: string;
  canPromote: boolean;
  currentUserId: string;
}) {
  const isPending = application.status === "PENDING";
  const isSelf = application.user_id === currentUserId;
  const canApprove = canPromote && isPending && !isSelf;

  return (
    <article className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#14211f]">Worker application</h3>
          <p className="mt-1 text-sm text-[#5d706b]">{application.skills.join(", ") || "No skills listed"}</p>
        </div>
        <StatusBadge status={application.status} />
      </div>
      <p className="mt-4 text-sm leading-6 text-[#5d706b]">{application.experience}</p>
      {application.portfolio_url ? (
        <a
          href={application.portfolio_url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex text-sm font-medium text-zinc-950 underline"
        >
          Portfolio
        </a>
      ) : null}
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <form action={reviewWorkerApplication}>
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="application_id" value={application.id} />
          <input type="hidden" name="applicant_id" value={application.user_id} />
          <input type="hidden" name="decision" value="APPROVED" />
          <Button type="submit" disabled={!canApprove}>
            <Check size={16} />
            Approve as worker
          </Button>
        </form>
        <form action={reviewWorkerApplication}>
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="application_id" value={application.id} />
          <input type="hidden" name="applicant_id" value={application.user_id} />
          <input type="hidden" name="decision" value="REJECTED" />
          <Button type="submit" variant="secondary" disabled={!isPending}>
            <X size={16} />
            Reject
          </Button>
        </form>
      </div>
      {!canPromote ? (
        <p className="mt-3 text-xs text-zinc-500">Only ADMIN accounts can change a user role to WORKER.</p>
      ) : null}
      {isSelf ? (
        <p className="mt-3 text-xs text-amber-700">
          This is your own account. Use a second Google account to test worker approval so you do not replace your admin
          role.
        </p>
      ) : null}
      {!isPending ? <p className="mt-3 text-xs text-zinc-500">This application has already been reviewed.</p> : null}
    </article>
  );
}
