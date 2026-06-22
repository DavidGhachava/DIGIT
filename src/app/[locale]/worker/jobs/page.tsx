import { BriefcaseBusiness, LockKeyhole, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { SiteHeader } from "@/components/layout/site-header";
import { LinkButton } from "@/components/ui/button";
import { isLocale, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";

type WorkerJob = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  location: string;
  created_at: string;
};

export default async function WorkerJobsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    return (
      <>
        <SiteHeader locale={locale as Locale} signedIn={false} role="USER" displayName={null} />
        <AccessMessage locale={locale} title="Sign in required" body="Workers must sign in to view assigned jobs." />
      </>
    );
  }

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userData.user.id).single();

  if (profile?.role !== "WORKER") {
    return (
      <>
        <SiteHeader locale={locale as Locale} signedIn role={profile?.role ?? "USER"} displayName={null} accountKey={userData.user.id} />
        <AccessMessage
          locale={locale}
          title="Worker access required"
          body="This page is for approved workers. Apply first, then an admin can approve your account."
        />
      </>
    );
  }

  const { data: jobs } = await supabase
    .from("jobs")
    .select("id,title,description,category,status,location,created_at")
    .eq("worker_id", userData.user.id)
    .order("created_at", { ascending: false });

  const assignedJobs = (jobs ?? []) as WorkerJob[];

  return (
    <>
      <SiteHeader locale={locale as Locale} signedIn role="WORKER" displayName={null} accountKey={userData.user.id} />
      <main className="min-h-[calc(100vh-4rem)] bg-[#f6fbf9]">
        <section className="border-b border-emerald-100 bg-[linear-gradient(135deg,#ffffff_0%,#ecfaf4_100%)]">
          <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
              <BriefcaseBusiness size={16} />
              Worker workspace
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-[#14211f]">My assigned jobs</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5d706b]">
              Jobs appear here after a manager assigns them to you.
            </p>
          </div>
        </section>
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {assignedJobs.length ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {assignedJobs.map((job) => (
                <article key={job.id} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-[#14211f]">{job.title}</h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#5d706b]">
                        <MapPin size={14} />
                        {job.location} · {job.category.replaceAll("_", " ")}
                      </p>
                    </div>
                    <StatusBadge status={job.status} />
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#5d706b]">{job.description}</p>
                  <LinkButton href={`/${locale}/jobs/${job.id}`} variant="secondary" className="mt-4">
                    Open job
                  </LinkButton>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-emerald-200 bg-white p-8 text-center">
              <h2 className="text-xl font-semibold text-[#14211f]">No assigned jobs yet</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#5d706b]">
                When an admin assigns a request to you, it will show here.
              </p>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

function AccessMessage({ locale, title, body }: { locale: string; title: string; body: string }) {
  return (
    <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-[#f6fbf9] px-4">
      <section className="w-full max-w-md rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-sm">
        <LockKeyhole className="mx-auto text-emerald-700" />
        <h1 className="mt-4 text-2xl font-semibold text-[#14211f]">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-[#5d706b]">{body}</p>
        <LinkButton href={`/${locale}/worker/apply`} className="mt-5">
          Apply as worker
        </LinkButton>
      </section>
    </main>
  );
}
