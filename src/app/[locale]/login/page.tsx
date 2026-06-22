import { notFound } from "next/navigation";
import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { SiteHeader } from "@/components/layout/site-header";
import { LinkButton } from "@/components/ui/button";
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

  return (
    <>
      <SiteHeader
        locale={locale as Locale}
        signedIn={Boolean(userData.user)}
        role="USER"
        displayName={userData.user?.email?.split("@")[0] ?? null}
        accountKey={userData.user?.id}
      />
      <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-[radial-gradient(circle_at_top,var(--digit-accent-soft),transparent_34%),#f5f7fb] px-4 py-10">
        <section className="w-full max-w-md rounded-2xl border border-[#dfe6f2] bg-white p-6 shadow-xl shadow-slate-950/10">
          <p className="text-sm font-medium text-[var(--digit-accent)]">Fast account setup</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#101522]">
            {userData.user ? "You are signed in" : "Sign in to DIGIT"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#536075]">
            Google login keeps posting simple for business owners. Supabase handles the secure session.
          </p>
          <div className="mt-6">
            {userData.user ? (
              <LinkButton href={nextPath} className="w-full">
                Continue
              </LinkButton>
            ) : (
              <GoogleLoginButton locale={locale} nextPath={nextPath} />
            )}
          </div>
        </section>
      </main>
    </>
  );
}
