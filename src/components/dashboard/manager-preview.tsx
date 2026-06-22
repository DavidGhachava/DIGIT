import { CheckCircle2, Clock3, MessageSquareText, MonitorCog, UserRoundCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const jobs = [
  {
    title: "Fix online menu on restaurant website",
    category: "WEBSITE",
    status: "UNDER_REVIEW",
    worker: "Unassigned",
  },
  {
    title: "Reinstall Windows for accounting PC",
    category: "COMPUTER_REPAIR",
    status: "ASSIGNED",
    worker: "Giorgi K.",
  },
  {
    title: "Design launch logo for barber shop",
    category: "DESIGN",
    status: "IN_PROGRESS",
    worker: "Nino M.",
  },
];

export function ManagerPreview() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
          <h2 className="text-sm font-semibold text-zinc-500">Role views</h2>
          <div className="mt-4 space-y-2">
            {[
              ["Manager", MonitorCog],
              ["Worker", UserRoundCheck],
              ["Messages", MessageSquareText],
            ].map(([label, Icon]) => (
              <button
                key={label as string}
                className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-zinc-700 hover:bg-white"
              >
                <Icon size={16} />
                {label as string}
              </button>
            ))}
          </div>
        </aside>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-zinc-500">Operations</p>
              <h2 className="mt-1 text-2xl font-semibold text-zinc-950">Dispatch queue</h2>
            </div>
            <Button variant="secondary">Assign selected</Button>
          </div>
          <div className="mt-4 overflow-hidden rounded-lg border border-zinc-200">
            {jobs.map((job) => (
              <div
                key={job.title}
                className="grid gap-3 border-b border-zinc-200 p-4 last:border-b-0 md:grid-cols-[1fr_150px_150px_130px]"
              >
                <div>
                  <p className="font-medium text-zinc-950">{job.title}</p>
                  <p className="mt-1 text-sm text-zinc-500">Batumi · image attached · user verified</p>
                </div>
                <Badge>{job.category}</Badge>
                <div className="flex items-center gap-2 text-sm text-zinc-700">
                  <Clock3 size={15} />
                  {job.status}
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-zinc-950">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  {job.worker}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
