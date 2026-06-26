import { notFound, redirect } from "next/navigation";
import { AccountForm } from "@/components/auth/account-form";
import { SiteHeader } from "@/components/layout/site-header";
import { isLocale, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const nextPath = query.next?.startsWith(`/${locale}`) ? query.next : `/${locale}/dashboard`;
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (userData.user) {
    redirect(nextPath);
  }

  return (
    <>
      <SiteHeader
        locale={locale as Locale}
        signedIn={false}
        role="USER"
        displayName={null}
      />
      <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-[#f7f7f2] px-4 py-10">
        <section className="w-full max-w-md rounded-3xl border border-[#deded7] bg-white p-5 shadow-xl shadow-slate-950/10">
          <p className="text-xs font-semibold uppercase text-[var(--digit-accent)]">Quick account</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#111111]">Start in under a minute</h1>
          <p className="mt-3 text-sm leading-6 text-[#5f5f5f]">
            Create an account so your request, phone number, and job status stay connected.
          </p>
          <div className="mt-6">
            <AccountForm locale={locale} nextPath={nextPath} />
          </div>
        </section>
      </main>
    </>
  );
}
