import { notFound } from "next/navigation";
import { PostIssueForm } from "@/components/jobs/post-issue-form";
import { SiteHeader } from "@/components/layout/site-header";
import { isLocale, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";

export default async function PostIssuePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const { data: profile } = userData.user
    ? await supabase.from("profiles").select("phone,role,full_name").eq("id", userData.user.id).single()
    : { data: null };

  return (
    <>
      <SiteHeader
        locale={locale as Locale}
        signedIn={Boolean(userData.user)}
        role={profile?.role ?? "USER"}
        displayName={profile?.full_name}
        accountKey={userData.user?.id}
      />
      <main className="bg-[#f6fbf9] px-4 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-medium text-[#0f8f72]">Under one minute</p>
            <h1 className="mt-2 text-4xl font-semibold text-[#14211f]">Post an IT problem</h1>
            <p className="mt-4 leading-7 text-[#5d706b]">
              Business owners should be able to take a picture, describe the problem, and submit it from a phone.
              Managers will review the request before assigning a verified worker.
            </p>
            <div className="mt-6 rounded-2xl border border-emerald-100 bg-white p-4 text-sm leading-6 text-[#31534d] shadow-sm">
              After you submit, you will see the request on your dashboard with status <strong>SUBMITTED</strong>.
              Nothing is assigned yet until a manager reviews it.
            </div>
          </div>
          <PostIssueForm locale={locale} defaultPhone={profile?.phone ?? ""} />
        </section>
      </main>
    </>
  );
}
