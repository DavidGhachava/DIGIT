import { CheckCircle2, LockKeyhole, UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/dashboard/empty-state";
import { JobList, type DashboardJobItem } from "@/components/dashboard/job-list";
import { NextSteps } from "@/components/dashboard/next-steps";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { SiteHeader } from "@/components/layout/site-header";
import { LinkButton } from "@/components/ui/button";
import { isLocale, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

type DashboardApplication = {
  id: string;
  skills: string[];
  status: string;
  created_at: string;
};

type SearchParams = {
  created?: string;
};

export default async function DashboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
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
        <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-zinc-50 px-4">
          <section className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 text-center shadow-sm">
            <LockKeyhole className="mx-auto text-zinc-500" />
            <h1 className="mt-4 text-2xl font-semibold text-zinc-950">Sign in first</h1>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Your dashboard is private. Sign in to post issues, track requests, or apply as a worker.
            </p>
            <LinkButton href={`/${locale}/login?next=/${locale}/dashboard`} className="mt-5">
              Sign in
            </LinkButton>
          </section>
        </main>
      </>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name,role")
    .eq("id", userData.user.id)
    .single();

  const role = (profile?.role ?? "USER") as UserRole;
  const isStaff = role === "MANAGER" || role === "ADMIN";

  const { data: jobs } = await supabase
    .from("jobs")
    .select("id,title,category,status,location,created_at")
    .order("created_at", { ascending: false })
    .limit(isStaff ? 25 : 10);

  const dashboardJobs = (jobs ?? []) as DashboardJobItem[];

  const { data: applications } = await supabase
    .from("worker_applications")
    .select("id,skills,status,created_at")
    .order("created_at", { ascending: false })
    .limit(isStaff ? 20 : 1);

  const dashboardApplications = (applications ?? []) as DashboardApplication[];
  const submittedCount = dashboardJobs.filter((job) => job.status === "SUBMITTED").length;
  const assignedCount = dashboardJobs.filter((job) => job.status === "ASSIGNED" || job.status === "IN_PROGRESS").length;
  const completedCount = dashboardJobs.filter((job) => job.status === "COMPLETED").length;

  return (
    <>
      <SiteHeader
        locale={locale as Locale}
        isStaff={isStaff}
        signedIn
        role={role}
        displayName={profile?.full_name}
        accountKey={userData.user.id}
      />
      <main className="min-h-[calc(100vh-4rem)] bg-[#f6fbf9]">
        <section className="border-b border-emerald-100 bg-[linear-gradient(135deg,#ffffff_0%,#effaf5_100%)]">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="flex items-center gap-2 text-sm font-medium text-zinc-500">
                  <UserRound size={16} />
                  Signed in as {role}
                </p>
                {query.created ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800">
                    <CheckCircle2 size={15} />
                    Request submitted
                  </span>
                ) : null}
              </div>
              <h1 className="mt-3 text-3xl font-semibold text-[#14211f]">
                {isStaff ? "Operations dashboard" : "My DIGIT requests"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5d706b]">
                {isStaff
                  ? "You can review incoming jobs and assign workers. Normal users only see their own requests."
                  : "You are using the customer view. Post an issue, then track manager review and worker assignment here."}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <LinkButton href={`/${locale}/post-issue`}>Post issue</LinkButton>
              <LinkButton href={`/${locale}/worker/apply`} variant="secondary">
                Apply as worker
              </LinkButton>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 pt-8 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            ["Submitted", submittedCount, "bg-sky-50 text-sky-800"],
            ["Assigned / active", assignedCount, "bg-indigo-50 text-indigo-800"],
            ["Completed", completedCount, "bg-emerald-50 text-emerald-800"],
          ].map(([label, value, tone]) => (
            <div key={label as string} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-[#5d706b]">{label as string}</p>
              <div className={`mt-3 inline-flex rounded-xl px-3 py-1 text-2xl font-semibold ${tone as string}`}>
                {value as number}
              </div>
            </div>
          ))}
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div>{dashboardJobs.length ? <JobList jobs={dashboardJobs} locale={locale} title={isStaff ? "Job queue" : "My requests"} /> : <EmptyState locale={locale} />}</div>
          <div className="space-y-6">
            <NextSteps />
            <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-[#14211f]">Worker application</h2>
              <div className="mt-4 space-y-3">
                {dashboardApplications.length ? (
                  dashboardApplications.map((application) => (
                    <div key={application.id} className="rounded-xl border border-emerald-100 bg-[#fbfffd] p-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium text-[#14211f]">Application status</p>
                        <StatusBadge status={application.status} />
                      </div>
                      <p className="mt-2 text-sm text-[#5d706b]">{application.skills.join(", ")}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm leading-6 text-[#5d706b]">
                    You have not applied as a worker. This is separate from posting issues as a customer.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
