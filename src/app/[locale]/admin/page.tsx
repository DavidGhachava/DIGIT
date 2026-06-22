import { BriefcaseBusiness, Clock3, LockKeyhole, ShieldCheck, UserRoundCheck, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { AdminJobCard, type AdminJob, type WorkerOption } from "@/components/admin/admin-job-card";
import {
  WorkerApplicationCard,
  type AdminWorkerApplication,
} from "@/components/admin/worker-application-card";
import { SiteHeader } from "@/components/layout/site-header";
import { LinkButton } from "@/components/ui/button";
import { isLocale, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

export default async function AdminPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ notice?: string; status?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    return (
      <>
        <SiteHeader locale={locale as Locale} signedIn={false} role="USER" displayName={null} />
        <AccessMessage locale={locale} title="Sign in required" body="You need to sign in before opening admin tools." />
      </>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  const role = (profile?.role ?? "USER") as UserRole;
  const isStaff = role === "MANAGER" || role === "ADMIN";

  if (!isStaff) {
    return (
      <>
        <SiteHeader locale={locale as Locale} signedIn role={role} displayName={null} accountKey={userData.user.id} />
        <AccessMessage
          locale={locale}
          title="Admin access required"
          body={`Your current role is ${role}. After we promote your account to ADMIN, this page will show job review and worker approval tools.`}
        />
      </>
    );
  }

  const [{ data: jobs }, { data: applications }, { data: workers }] = await Promise.all([
    supabase
      .from("jobs")
      .select("id,title,description,category,status,location,contact_phone,created_at")
      .order("created_at", { ascending: false })
      .limit(30),
    supabase
      .from("worker_applications")
      .select("id,user_id,skills,experience,portfolio_url,status,created_at")
      .order("created_at", { ascending: false })
      .limit(30),
    supabase
      .from("profiles")
      .select("id,full_name,phone")
      .eq("role", "WORKER")
      .order("created_at", { ascending: false }),
  ]);

  const adminJobs = (jobs ?? []) as AdminJob[];
  const statusFilter = query.status ?? "all";
  const filteredJobs = adminJobs.filter((job) => {
    if (statusFilter === "all") return true;
    if (statusFilter === "active") return ["UNDER_REVIEW", "ASSIGNED", "IN_PROGRESS"].includes(job.status);
    return job.status === statusFilter;
  });
  const workerApplications = (applications ?? []) as AdminWorkerApplication[];
  const workerOptions = (workers ?? []) as WorkerOption[];
  const submittedJobs = adminJobs.filter((job) => job.status === "SUBMITTED").length;
  const activeJobs = adminJobs.filter((job) => ["UNDER_REVIEW", "ASSIGNED", "IN_PROGRESS"].includes(job.status)).length;
  const pendingWorkerApplications = workerApplications.filter((application) => application.status === "PENDING");
  const reviewedWorkerApplications = workerApplications.filter((application) => application.status !== "PENDING");
  const stats: Array<[string, number, LucideIcon, string]> = [
    ["Visible jobs", adminJobs.length, BriefcaseBusiness, "bg-sky-50 text-sky-800"],
    ["Submitted", submittedJobs, Clock3, "bg-amber-50 text-amber-800"],
    ["Active", activeJobs, ShieldCheck, "bg-indigo-50 text-indigo-800"],
    ["Workers", workerOptions.length, UsersRound, "bg-emerald-50 text-emerald-800"],
  ];
  const noticeText: Record<string, { tone: string; text: string }> = {
    "no-worker-selected": {
      tone: "border-amber-200 bg-amber-50 text-amber-800",
      text: "Select an approved worker before assigning a job.",
    },
    "worker-assigned": {
      tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
      text: "Worker assigned successfully.",
    },
    "job-updated": {
      tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
      text: "Job status updated.",
    },
    "worker-approved": {
      tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
      text: "Worker approved. They can now receive assigned jobs.",
    },
    "worker-rejected": {
      tone: "border-zinc-200 bg-zinc-100 text-zinc-700",
      text: "Worker application rejected.",
    },
    "cannot-approve-self": {
      tone: "border-amber-200 bg-amber-50 text-amber-800",
      text: "Do not approve your own admin account as a worker. Use a second Google account for worker testing.",
    },
    "admin-required": {
      tone: "border-red-200 bg-red-50 text-red-800",
      text: "Only an ADMIN can approve workers.",
    },
    "worker-approval-failed": {
      tone: "border-red-200 bg-red-50 text-red-800",
      text: "Worker approval failed while updating the user role.",
    },
    "worker-review-failed": {
      tone: "border-red-200 bg-red-50 text-red-800",
      text: "Worker application review failed.",
    },
    "worker-assign-failed": {
      tone: "border-red-200 bg-red-50 text-red-800",
      text: "Worker assignment failed.",
    },
    "job-update-failed": {
      tone: "border-red-200 bg-red-50 text-red-800",
      text: "Job status update failed.",
    },
  };
  const notice = query.notice ? noticeText[query.notice] : null;

  return (
    <>
      <SiteHeader locale={locale as Locale} isStaff signedIn role={role} displayName={null} accountKey={userData.user.id} />
      <main className="min-h-[calc(100vh-4rem)] bg-[#f6fbf9]">
        <section className="border-b border-emerald-100 bg-[linear-gradient(135deg,#ffffff_0%,#ecfaf4_100%)]">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                <ShieldCheck size={16} />
                Signed in as {role}
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-[#14211f]">Admin operations</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5d706b]">
                Review submitted requests, approve verified workers, and assign work manually.
              </p>
            </div>
            <LinkButton href={`/${locale}/dashboard`} variant="secondary">
              Customer view
            </LinkButton>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {stats.map(([label, value, Icon, tone]) => (
            <div key={label} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <div className={`grid size-10 place-items-center rounded-xl ${tone}`}>
                <Icon size={18} />
              </div>
              <p className="mt-4 text-sm font-medium text-[#5d706b]">{label}</p>
              <p className="mt-1 text-3xl font-semibold text-[#14211f]">{value}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
          <div>
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-[#14211f]">Job queue</h2>
                <p className="mt-1 text-sm text-[#5d706b]">{filteredJobs.length} shown of {adminJobs.length} jobs</p>
              </div>
            </div>
            <div className="mb-4 flex flex-wrap gap-2">
              {[
                ["all", "All"],
                ["SUBMITTED", "Submitted"],
                ["active", "Active"],
                ["ASSIGNED", "Assigned"],
                ["COMPLETED", "Completed"],
              ].map(([value, label]) => (
                <LinkButton
                  key={value}
                  href={`/${locale}/admin?status=${value}`}
                  variant={statusFilter === value ? "primary" : "secondary"}
                  className="h-9 px-3"
                >
                  {label}
                </LinkButton>
              ))}
            </div>
            {notice ? (
              <div className={`mb-4 rounded-xl border p-4 text-sm ${notice.tone}`}>{notice.text}</div>
            ) : null}
            <div className="space-y-4">
              {filteredJobs.length ? (
                filteredJobs.map((job) => (
                  <AdminJobCard key={job.id} job={job} workers={workerOptions} locale={locale} />
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600">
                  No jobs match this filter.
                </div>
              )}
            </div>
          </div>

          <aside>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-[#14211f]">Pending worker applications</h2>
              <p className="mt-1 text-sm text-[#5d706b]">{pendingWorkerApplications.length} waiting for review</p>
            </div>
            <div className="space-y-4">
              {pendingWorkerApplications.length ? (
                pendingWorkerApplications.map((application) => (
                  <WorkerApplicationCard
                    key={application.id}
                    application={application}
                    locale={locale}
                    canPromote={role === "ADMIN"}
                    currentUserId={userData.user.id}
                  />
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600">
                  No pending worker applications.
                </div>
              )}
            </div>
            <div className="mt-6 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <UserRoundCheck className="text-emerald-700" size={18} />
                <h2 className="text-lg font-semibold text-[#14211f]">Approved workers</h2>
              </div>
              <div className="mt-4 space-y-3">
                {workerOptions.length ? (
                  workerOptions.map((worker) => (
                    <div key={worker.id} className="rounded-xl border border-emerald-100 bg-[#fbfffd] p-3">
                      <p className="font-medium text-[#14211f]">{worker.full_name ?? "Unnamed worker"}</p>
                      <p className="mt-1 text-sm text-[#5d706b]">{worker.phone ?? "No phone added"}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm leading-6 text-[#5d706b]">
                    No approved workers yet. Approve a worker application to make someone assignable.
                  </p>
                )}
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-[#14211f]">Reviewed applications</h2>
              <div className="mt-4 space-y-3">
                {reviewedWorkerApplications.length ? (
                  reviewedWorkerApplications.map((application) => (
                    <div key={application.id} className="rounded-xl border border-emerald-100 bg-[#fbfffd] p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-[#14211f]">{application.skills.join(", ") || "No skills listed"}</p>
                          <p className="mt-1 text-sm text-[#5d706b]">{new Date(application.created_at).toLocaleDateString()}</p>
                        </div>
                        <span className={application.status === "APPROVED" ? "rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800" : "rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800"}>
                          {application.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm leading-6 text-[#5d706b]">No reviewed applications yet.</p>
                )}
              </div>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}

function AccessMessage({ locale, title, body }: { locale: string; title: string; body: string }) {
  return (
    <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-zinc-50 px-4">
      <section className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 text-center shadow-sm">
        <LockKeyhole className="mx-auto text-zinc-500" />
        <h1 className="mt-4 text-2xl font-semibold text-zinc-950">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-600">{body}</p>
        <LinkButton href={`/${locale}/dashboard`} className="mt-5">
          Back to my requests
        </LinkButton>
      </section>
    </main>
  );
}
