import { CalendarClock, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/ui/button";

export type DashboardJobItem = {
  id: string;
  title: string;
  category: string;
  status: string;
  location: string;
  created_at: string;
};

export function JobList({
  jobs,
  locale,
  title = "My requests",
}: {
  jobs: DashboardJobItem[];
  locale: string;
  title?: string;
}) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 border-b border-emerald-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#14211f]">{title}</h2>
          <p className="mt-1 text-sm text-[#5d706b]">Track what happened after submitting a problem.</p>
        </div>
        <LinkButton href={`/${locale}/post-issue`} variant="secondary">
          New issue
        </LinkButton>
      </div>
      <div className="mt-4 space-y-3">
        {jobs.map((job) => (
          <article key={job.id} className="rounded-xl border border-emerald-100 bg-[#fbfffd] p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="font-semibold text-[#14211f]">{job.title}</h3>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-[#5d706b]">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarClock size={14} />
                    {new Date(job.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <StatusBadge status={job.status} />
            </div>
            <p className="mt-3 text-sm font-medium text-[#31534d]">{job.category.replaceAll("_", " ")}</p>
            <LinkButton href={`/${locale}/jobs/${job.id}`} variant="secondary" className="mt-4">
              Open job
            </LinkButton>
          </article>
        ))}
      </div>
    </div>
  );
}
