import { BriefcaseBusiness, ClipboardPlus, LayoutDashboard, LogIn, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import { LinkButton } from "@/components/ui/button";
import { SettingsMenu } from "@/components/layout/settings-menu";

type SiteHeaderProps = {
  locale: Locale;
  isStaff?: boolean;
  signedIn?: boolean;
  role?: string;
  displayName?: string | null;
  accountKey?: string;
};

export async function SiteHeader({
  locale,
  isStaff = false,
  signedIn: signedInProp,
  role: roleProp,
  displayName: displayNameProp,
  accountKey: accountKeyProp,
}: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const nav = dict.nav as Record<string, string>;
  let signedIn = signedInProp ?? false;
  let role = roleProp ?? "USER";
  let displayName = displayNameProp ?? null;
  let accountKey = accountKeyProp ?? "guest";

  if (signedInProp === undefined || roleProp === undefined || displayNameProp === undefined) {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    const { data: profile } = userData.user
      ? await supabase.from("profiles").select("full_name,role").eq("id", userData.user.id).single()
      : { data: null };

    signedIn = Boolean(userData.user);
    role = profile?.role ?? "USER";
    displayName = profile?.full_name || userData.user?.email?.split("@")[0] || "Account";
    accountKey = userData.user?.id ?? "guest";
  }

  if (signedIn && accountKey === "guest") {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    accountKey = userData.user?.id ?? "guest";
  }

  const showAdmin = isStaff || role === "MANAGER" || role === "ADMIN";
  const showWorker = role === "WORKER";
  const accountLabel = displayName || "Account";

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfe6f2] bg-white/82 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href={`/${locale}`} className="flex items-center gap-2 text-base font-bold text-[#14211f]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#101522] text-white shadow-sm shadow-blue-950/20">
            <BriefcaseBusiness size={17} />
          </span>
          <span>{nav.product}</span>
          <span className="hidden rounded-full border border-[#dbe4f4] bg-[#f6f8fc] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-normal text-[#536075] sm:inline-flex">
            {nav.batumi}
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#536075] md:flex">
          <a href={`/${locale}#services`} className="inline-flex items-center gap-2 transition hover:text-[var(--digit-accent)]">
            <Wrench size={16} />
            {nav.services}
          </a>
          <a href={`/${locale}#how-it-works`} className="transition hover:text-[var(--digit-accent)]">
            {nav.howItWorks}
          </a>
          <a href={`/${locale}#for-businesses`} className="inline-flex items-center gap-2 transition hover:text-[var(--digit-accent)]">
            <Sparkles size={16} />
            {nav.forBusinesses}
          </a>
          <a href={`/${locale}/dashboard`} className="inline-flex items-center gap-2 transition hover:text-[var(--digit-accent)]">
            <LayoutDashboard size={16} />
            {nav.dashboard}
          </a>
          {showWorker ? (
            <a href={`/${locale}/worker/jobs`} className="transition hover:text-[var(--digit-accent)]">
              {nav.workerJobs}
            </a>
          ) : null}
          {showAdmin ? (
            <a href={`/${locale}/admin`} className="inline-flex items-center gap-2 transition hover:text-[var(--digit-accent)]">
              <ShieldCheck size={16} />
              {nav.admin}
            </a>
          ) : null}
        </nav>
        <div className="flex items-center gap-2">
          <LinkButton href={`/${locale}/post-issue`} className="hidden sm:inline-flex">
            <ClipboardPlus size={16} />
            {nav.postProblem}
          </LinkButton>
          {signedIn ? (
            <>
              <LinkButton href={`/${locale}/dashboard`} variant="secondary" className="hidden lg:inline-flex">
                {accountLabel}
              </LinkButton>
              <SettingsMenu locale={locale} accountKey={accountKey} />
            </>
          ) : (
            <LinkButton href={`/${locale}/login`} variant="secondary">
              <LogIn size={16} />
              {nav.login}
            </LinkButton>
          )}
        </div>
      </div>
    </header>
  );
}
