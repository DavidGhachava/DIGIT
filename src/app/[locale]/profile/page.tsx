import { ArrowRight, Bell, Languages, LockKeyhole, LogOut, Phone, ShieldCheck, UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import { updateProfile } from "@/app/[locale]/profile/actions";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { getDictionary, isLocale, languageOptions, type Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";

type ProfileNotice = "profile-saved" | "profile-failed";

export default async function ProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ notice?: ProfileNotice }>;
}) {
  const { locale } = await params;
  const query = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }
  const dict = getDictionary(locale);
  const text = dict.settings;
  const notices = {
    "profile-saved": text.saved,
    "profile-failed": text.failed,
  };

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    return (
      <>
        <SiteHeader locale={locale as Locale} signedIn={false} role="USER" displayName={null} />
        <main className="grid min-h-[calc(100vh-4.25rem)] place-items-center bg-[#f5f7fb] px-4">
          <section className="w-full max-w-md rounded-3xl border border-[#dfe6f2] bg-white p-7 text-center shadow-sm">
            <LockKeyhole className="mx-auto text-[var(--digit-accent)]" />
            <h1 className="mt-4 text-2xl font-semibold text-[#101522]">{text.signInRequired}</h1>
            <p className="mt-2 text-sm leading-6 text-[#536075]">{text.signInCopy}</p>
            <LinkButton href={`/${locale}/login?next=/${locale}/profile`} className="mt-5 w-full">
              {text.signIn}
            </LinkButton>
          </section>
        </main>
      </>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name,phone,role,preferred_language")
    .eq("id", userData.user.id)
    .single();

  const role = profile?.role ?? "USER";
  const displayName = profile?.full_name || userData.user.email?.split("@")[0] || "Account";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <>
      <SiteHeader locale={locale as Locale} signedIn role={role} displayName={profile?.full_name} accountKey={userData.user.id} />
      <main className="min-h-[calc(100vh-4.25rem)] bg-[#f5f7fb] px-4 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col justify-between gap-5 border-b border-[#dfe6f2] pb-8 lg:flex-row lg:items-end">
            <div>
              <Badge className="border-[#cfdaf0] text-[#24324a]">
                <UserRound size={13} className="text-[var(--digit-accent)]" />
                {text.badge}
              </Badge>
              <h1 className="mt-4 text-4xl font-semibold tracking-normal text-[#101522]">{text.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#536075]">{text.subtitle}</p>
            </div>
            {query.notice ? (
              <p className="rounded-xl border border-[var(--digit-accent)]/20 bg-[var(--digit-accent-soft)] px-4 py-3 text-sm font-medium text-[var(--digit-accent-dark)]">
                {notices[query.notice]}
              </p>
            ) : null}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[360px_1fr]">
            <aside className="space-y-4">
              <section className="rounded-3xl border border-[#dfe6f2] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="grid size-14 place-items-center rounded-2xl bg-[#101522] text-lg font-semibold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold text-[#101522]">{displayName}</h2>
                    <p className="truncate text-sm text-[#536075]">{userData.user.email}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl border border-[#dfe6f2] bg-[#f8fbff] p-4">
                    <p className="text-xs font-semibold uppercase text-[#64748b]">{text.role}</p>
                    <p className="mt-1 font-semibold text-[#101522]">{dict.roles[role as keyof typeof dict.roles] ?? role}</p>
                  </div>
                  <div className="rounded-2xl border border-[#dfe6f2] bg-[#f8fbff] p-4">
                    <p className="text-xs font-semibold uppercase text-[#64748b]">{text.contactPhone}</p>
                    <p className="mt-1 font-semibold text-[#101522]">{profile?.phone || text.notAdded}</p>
                  </div>
                </div>
              </section>

              <section className="rounded-3xl border border-[#dfe6f2] bg-white p-5 shadow-sm">
                <h2 className="font-semibold text-[#101522]">{text.quickActions}</h2>
                <div className="mt-4 grid gap-2">
                  <LinkButton href={`/${locale}/dashboard`} variant="secondary" className="justify-between">
                    {text.myRequests}
                    <ArrowRight size={15} />
                  </LinkButton>
                  {role === "WORKER" ? (
                    <LinkButton href={`/${locale}/worker/jobs`} variant="secondary" className="justify-between">
                      {text.myJobs}
                      <ArrowRight size={15} />
                    </LinkButton>
                  ) : null}
                  {role === "ADMIN" || role === "MANAGER" ? (
                    <LinkButton href={`/${locale}/admin`} variant="secondary" className="justify-between">
                      {text.adminOperations}
                      <ArrowRight size={15} />
                    </LinkButton>
                  ) : null}
                </div>
              </section>
            </aside>

            <div className="space-y-6">
              <form action={updateProfile} className="rounded-3xl border border-[#dfe6f2] bg-white p-6 shadow-sm">
                <input type="hidden" name="locale" value={locale} />
                <div className="flex items-start gap-4 border-b border-[#edf1f7] pb-5">
                  <div className="grid size-11 place-items-center rounded-xl bg-[var(--digit-accent-soft)] text-[var(--digit-accent)]">
                    <UserRound size={19} />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-[#101522]">{text.publicIdentity}</h2>
                    <p className="mt-1 text-sm leading-6 text-[#536075]">{text.publicIdentityCopy}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <div>
                    <Label htmlFor="email">{text.email}</Label>
                    <Input id="email" value={userData.user.email ?? ""} disabled className="mt-2 bg-[#f8fafc] text-[#64748b]" />
                  </div>
                  <div>
                    <Label htmlFor="full_name">{text.displayName}</Label>
                    <Input id="full_name" name="full_name" defaultValue={profile?.full_name ?? ""} placeholder={text.yourName} className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="phone">{text.contactPhone}</Label>
                    <div className="relative mt-2">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" size={16} />
                      <Input id="phone" name="phone" type="tel" defaultValue={profile?.phone ?? ""} placeholder="+995 ..." className="pl-9" />
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#64748b]">{text.phoneHelp}</p>
                  </div>
                  <div>
                    <Label htmlFor="preferred_language">{text.preferredLanguage}</Label>
                    <div className="relative mt-2">
                      <Languages className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" size={16} />
                      <select
                        id="preferred_language"
                        name="preferred_language"
                        defaultValue={profile?.preferred_language ?? locale}
                        className="h-11 w-full rounded-lg border border-[#d8deea] bg-white px-9 text-sm text-[#111827] outline-none transition focus:border-[var(--digit-accent)] focus:ring-2 focus:ring-[var(--digit-accent-soft)]"
                      >
                        {languageOptions.map((language) => (
                          <option key={language.code} value={language.code}>
                            {language.name} - {language.nativeName}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#64748b]">{text.languageHelp}</p>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button type="submit">{text.save}</Button>
                </div>
              </form>

              <section className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-[#dfe6f2] bg-white p-6 shadow-sm">
                  <div className="grid size-11 place-items-center rounded-xl bg-violet-50 text-violet-700">
                    <ShieldCheck size={19} />
                  </div>
                  <h2 className="mt-5 font-semibold text-[#101522]">{text.accessLevel}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#536075]">
                    {text.accessCopy} <span className="font-semibold text-[#101522]">{dict.roles[role as keyof typeof dict.roles] ?? role}</span>. {text.accessSuffix}
                  </p>
                </div>
                <div className="rounded-3xl border border-[#dfe6f2] bg-white p-6 shadow-sm">
                  <div className="grid size-11 place-items-center rounded-xl bg-amber-50 text-amber-700">
                    <Bell size={19} />
                  </div>
                  <h2 className="mt-5 font-semibold text-[#101522]">{text.notifications}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#536075]">{text.notificationsCopy}</p>
                </div>
              </section>

              <section className="rounded-3xl border border-red-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex gap-4">
                    <div className="grid size-11 place-items-center rounded-xl bg-red-50 text-red-600">
                      <LogOut size={19} />
                    </div>
                    <div>
                      <h2 className="font-semibold text-[#101522]">{text.signOut}</h2>
                      <p className="mt-1 text-sm leading-6 text-[#536075]">{text.signOutCopy}</p>
                    </div>
                  </div>
                  <form action={signOut}>
                    <input type="hidden" name="locale" value={locale} />
                    <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-200">
                      <LogOut size={16} />
                      {text.signOut}
                    </button>
                  </form>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
