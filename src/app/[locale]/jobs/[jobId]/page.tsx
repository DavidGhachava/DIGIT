import { ArrowLeft, ImageIcon, LockKeyhole, MapPin, Phone, UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { JobActionsPanel, type DetailWorkerOption } from "@/components/jobs/detail/job-actions-panel";
import { MessagePanel, type JobMessage, type MessageSender } from "@/components/jobs/detail/message-panel";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { SiteHeader } from "@/components/layout/site-header";
import { LinkButton } from "@/components/ui/button";
import { isLocale, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

type DetailJob = {
  id: string;
  user_id: string;
  manager_id: string | null;
  worker_id: string | null;
  title: string;
  description: string;
  category: string;
  location: string;
  contact_phone: string | null;
  status: string;
  created_at: string;
};

type JobImage = {
  id: string;
  image_url: string;
};

type Notice = {
  tone: string;
  text: string;
};

const notices: Record<string, Notice> = {
  "message-sent": { tone: "border-emerald-200 bg-emerald-50 text-emerald-800", text: "Message sent." },
  "message-failed": {
    tone: "border-red-200 bg-red-50 text-red-800",
    text: "Message could not be sent. Messaging usually starts after assignment.",
  },
  "empty-message": { tone: "border-amber-200 bg-amber-50 text-amber-800", text: "Write a message first." },
  "status-updated": { tone: "border-emerald-200 bg-emerald-50 text-emerald-800", text: "Job status updated." },
  "status-denied": { tone: "border-red-200 bg-red-50 text-red-800", text: "You cannot change this job status." },
  "status-failed": { tone: "border-red-200 bg-red-50 text-red-800", text: "Status update failed." },
  "worker-assigned": { tone: "border-emerald-200 bg-emerald-50 text-emerald-800", text: "Worker assigned." },
  "no-worker-selected": { tone: "border-amber-200 bg-amber-50 text-amber-800", text: "Select a worker first." },
  "assign-denied": { tone: "border-red-200 bg-red-50 text-red-800", text: "Only managers/admins can assign workers." },
  "assign-failed": { tone: "border-red-200 bg-red-50 text-red-800", text: "Worker assignment failed." },
};

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; jobId: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { locale, jobId } = await params;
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
        <AccessMessage locale={locale} title="Sign in required" body="Sign in to view this job." />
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

  const { data: jobData } = await supabase
    .from("jobs")
    .select("id,user_id,manager_id,worker_id,title,description,category,location,contact_phone,status,created_at")
    .eq("id", jobId)
    .single();

  if (!jobData) {
    notFound();
  }

  const job = jobData as DetailJob;
  const isOwner = job.user_id === userData.user.id;
  const isAssignedWorker = job.worker_id === userData.user.id;

  if (!isOwner && !isAssignedWorker && !isStaff) {
    return (
      <>
        <SiteHeader locale={locale as Locale} isStaff={isStaff} signedIn role={role} displayName={null} accountKey={userData.user.id} />
        <AccessMessage locale={locale} title="Access denied" body="Only the customer, assigned worker, manager, or admin can view this job." />
      </>
    );
  }

  const [{ data: images }, { data: messages }, { data: workers }] = await Promise.all([
    supabase.from("job_images").select("id,image_url").eq("job_id", job.id),
    supabase.from("messages").select("id,sender_id,body,created_at").eq("job_id", job.id).order("created_at", { ascending: true }),
    isStaff
      ? supabase.from("profiles").select("id,full_name,phone").eq("role", "WORKER").order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
  ]);

  const jobImages = (images ?? []) as JobImage[];
  const jobMessages = (messages ?? []) as JobMessage[];
  const senderIds = Array.from(new Set(jobMessages.map((message) => message.sender_id)));
  const { data: senders } = senderIds.length
    ? await supabase.from("profiles").select("id,full_name,role").in("id", senderIds)
    : { data: [] };
  const messageSenders = (senders ?? []) as MessageSender[];
  const workerOptions = (workers ?? []) as DetailWorkerOption[];
  const canMessage = ["ASSIGNED", "IN_PROGRESS", "COMPLETED"].includes(job.status);
  const notice = query.notice ? notices[query.notice] : null;

  return (
    <>
      <SiteHeader locale={locale as Locale} isStaff={isStaff} signedIn role={role} displayName={null} accountKey={userData.user.id} />
      <main className="min-h-[calc(100vh-4rem)] bg-[#f6fbf9]">
        <section className="border-b border-emerald-100 bg-[linear-gradient(135deg,#ffffff_0%,#ecfaf4_100%)]">
          <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <LinkButton href={`/${locale}/dashboard`} variant="ghost" className="mb-4">
              <ArrowLeft size={16} />
              Back
            </LinkButton>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                    <UserRound size={16} />
                    {role} view
                  </p>
                  <StatusBadge status={job.status} />
                </div>
                <h1 className="mt-3 text-3xl font-semibold text-[#14211f]">{job.title}</h1>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#5d706b]">
                  <MapPin size={15} />
                  {job.location} · {job.category.replaceAll("_", " ")} · {new Date(job.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div className="space-y-6">
            {notice ? <div className={`rounded-2xl border p-4 text-sm ${notice.tone}`}>{notice.text}</div> : null}
            <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-[#14211f]">Problem description</h2>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#5d706b]">{job.description}</p>
            </section>
            <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-emerald-700" />
                <h2 className="text-lg font-semibold text-[#14211f]">Images</h2>
              </div>
              {jobImages.length ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {jobImages.map((image) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={image.id}
                      src={image.image_url}
                      alt="Uploaded job reference"
                      className="aspect-video w-full rounded-xl border border-emerald-100 object-cover"
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-xl border border-dashed border-emerald-200 bg-[#fbfffd] p-4 text-sm text-[#5d706b]">
                  No images were uploaded for this job.
                </p>
              )}
            </section>
            <MessagePanel
              messages={jobMessages}
              locale={locale}
              jobId={job.id}
              currentUserId={userData.user.id}
              canSend={canMessage}
              senders={messageSenders}
            />
          </div>
          <aside className="space-y-6">
            <JobActionsPanel
              locale={locale}
              jobId={job.id}
              isStaff={isStaff}
              isAssignedWorker={isAssignedWorker}
              workers={workerOptions}
            />
            <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-[#14211f]">Participants</h2>
              <div className="mt-4 space-y-3 text-sm text-[#5d706b]">
                <p>Customer: {isOwner ? "You" : "Job customer"}</p>
                <p>Manager: {job.manager_id ? "Assigned" : "Not assigned yet"}</p>
                <p>Worker: {job.worker_id ? (isAssignedWorker ? "You" : "Assigned") : "Not assigned yet"}</p>
              </div>
            </section>
            <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-emerald-700" />
                <h2 className="text-lg font-semibold text-[#14211f]">Contact phone</h2>
              </div>
              <p className="mt-4 text-sm text-[#5d706b]">
                {job.contact_phone ? (
                  <a className="font-semibold text-[#0f8f72] underline" href={`tel:${job.contact_phone}`}>
                    {job.contact_phone}
                  </a>
                ) : (
                  "No phone number added."
                )}
              </p>
            </section>
          </aside>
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
        <LinkButton href={`/${locale}/dashboard`} className="mt-5">
          Back to my requests
        </LinkButton>
      </section>
    </main>
  );
}
