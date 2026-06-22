import { notFound } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { GoogleLoginButton } from "@/components/auth/google-login-button";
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
      {!userData.user ? (
        <main className="grid min-h-[calc(100vh-64px)] place-items-center bg-[#f7f7f2] px-5 py-10 sm:px-8">
          <section className="w-full max-w-sm rounded-3xl border border-[#deded7] bg-white p-5 text-center shadow-sm">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-[#f2f2ed] text-[#111111]">
              <LockKeyhole size={22} />
            </div>
            <h1 className="mt-4 text-2xl font-semibold text-[#111111]">Sign in to post a problem</h1>
            <p className="mt-3 text-sm leading-6 text-[#5f5f5f]">
              Your request needs an account so managers can contact you, track status, and assign the right worker.
            </p>
            <div className="mt-6">
              <GoogleLoginButton locale={locale} nextPath={`/${locale}/post-issue`} />
            </div>
          </section>
        </main>
      ) : (
      <main className="bg-[#f7f7f2] px-5 py-10 sm:px-8 lg:px-12">
        <section className="mx-auto grid w-full max-w-6xl gap-7 lg:grid-cols-[0.75fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-[#14a800]">Request intake</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight text-[#111111] sm:text-4xl">Post a problem</h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#5f5f5f]">
              Choose the closest service, explain what happened, and submit it for manager review. DIGIT keeps the
              process simple for customers and structured for workers.
            </p>
            <div className="mt-5 rounded-2xl border border-[#deded7] bg-white p-4 text-xs leading-5 text-[#4f4f49] shadow-sm">
              <strong className="text-[#111111]">Demo note:</strong> payment is not active yet. The app shows a starting
              estimate, then sends the request to managers for review and assignment.
            </div>
            <div className="mt-3 grid gap-2 text-xs text-[#4f4f49]">
              {["Starting estimate before submit", "Manager reviews every request", "Verified worker is assigned manually"].map((item) => (
                <div key={item} className="rounded-xl border border-[#deded7] bg-white px-3 py-2.5">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <PostIssueForm locale={locale} defaultPhone={profile?.phone ?? ""} />
        </section>
      </main>
      )}
    </>
  );
}
