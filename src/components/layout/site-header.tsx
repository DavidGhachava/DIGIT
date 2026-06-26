import { ClipboardPlus, LayoutDashboard, LogIn, ShieldCheck, Wrench } from "lucide-react";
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
  variant?: "light" | "dark";
};

export async function SiteHeader({
  locale,
  isStaff = false,
  signedIn: signedInProp,
  role: roleProp,
  displayName: displayNameProp,
  accountKey: accountKeyProp,
  variant = "light",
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
    displayName = profile?.full_name || userData.user?.email?.split("@")[0] || nav.account;
    accountKey = userData.user?.id ?? "guest";
  }

  if (signedIn && accountKey === "guest") {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    accountKey = userData.user?.id ?? "guest";
  }

  const showAdmin = isStaff || role === "MANAGER" || role === "ADMIN";
  const showWorker = role === "WORKER";
  const accountLabel = displayName || nav.account;
  const isDark = variant === "dark";

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur ${isDark ? "border-white/10 bg-[#111111]" : "border-[#deded7] bg-white/95"}`}>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href={`/${locale}`} className={`flex items-center gap-2 text-2xl font-bold leading-none tracking-[-0.04em] ${isDark ? "text-white" : "text-[#111111]"}`}>
          DIGIT
          <span className={`hidden rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-normal sm:inline-flex ${isDark ? "border-white/20 bg-white/10 text-white/70" : "border-[#deded7] bg-[#f7f7f2] text-[#5f5f5f]"}`}>
            {nav.batumi}
          </span>
        </a>
        <nav className={`hidden shrink-0 items-center gap-5 text-sm font-semibold md:flex ${isDark ? "text-white/86" : "text-[#33332f]"}`}>
          <a href={`/${locale}#services`} className="inline-flex items-center gap-2 transition hover:text-[#14a800]">
            <Wrench size={16} />
            {nav.services}
          </a>
          <a href={`/${locale}#how-it-works`} className="transition hover:text-[#14a800]">
            {nav.howItWorks}
          </a>
          <a href={`/${locale}#services`} className="transition hover:text-[#14a800]">
            {nav.findWorkers}
          </a>
          <a href={`/${locale}/dashboard`} className="inline-flex items-center gap-2 transition hover:text-[#14a800]">
            <LayoutDashboard size={16} />
            {nav.dashboard}
          </a>
          {showWorker ? (
            <a href={`/${locale}/worker/jobs`} className="transition hover:text-[#14a800]">
              {nav.workerJobs}
            </a>
          ) : null}
          {showAdmin ? (
            <a href={`/${locale}/admin`} className="inline-flex items-center gap-2 transition hover:text-[#14a800]">
              <ShieldCheck size={16} />
              {nav.admin}
            </a>
          ) : null}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LinkButton href={`/${locale}/post-issue`} className="h-10 rounded-full px-3 text-sm sm:px-4">
            <ClipboardPlus size={16} />
            <span className="hidden sm:inline">{nav.postProblem}</span>
            <span className="sm:hidden">{nav.postShort}</span>
          </LinkButton>
          {signedIn ? (
            <>
              <LinkButton href={`/${locale}/dashboard`} variant="secondary" className={`hidden h-10 lg:inline-flex ${isDark ? "border-white/15 bg-white/10 text-white hover:bg-white/15" : ""}`}>
                {accountLabel}
              </LinkButton>
              <SettingsMenu locale={locale} accountKey={accountKey} />
            </>
          ) : (
            <LinkButton href={`/${locale}/login`} variant="secondary" className={isDark ? "border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white" : ""}>
              <LogIn size={16} />
              {nav.login}
            </LinkButton>
          )}
        </div>
      </div>
    </header>
  );
}
