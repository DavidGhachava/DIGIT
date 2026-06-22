import { ArrowRight, BadgeCheck, BriefcaseBusiness, CheckCircle2, Code2, Laptop, Palette, Router, Share2, ShieldCheck, Smartphone, UserCheck } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { getDictionary, type Locale } from "@/lib/i18n";
import { PremiumCard, Reveal } from "@/components/marketing/motion-shell";

const serviceIcons = [Code2, Laptop, Palette, Smartphone, Share2, Router];
const serviceTones = [
  "bg-[var(--digit-accent-soft)] text-[var(--digit-accent)]",
  "bg-slate-100 text-slate-700",
  "bg-amber-50 text-amber-700",
  "bg-violet-50 text-violet-700",
  "bg-rose-50 text-rose-700",
  "bg-cyan-50 text-cyan-700",
];

export function ServiceSections({ locale }: { locale: string }) {
  const { home } = getDictionary(locale as Locale);

  return (
    <>
      <section id="for-businesses" className="border-b border-[#dfe6f2] bg-white py-18">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold text-[var(--digit-accent)]">{home.whyEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#101522] sm:text-4xl">{home.whyTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#536075]">{home.whyBody}</p>
          </Reveal>
          <div className="grid gap-3">
            {home.painPoints.map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <PremiumCard className="rounded-2xl border border-[#dfe6f2] bg-[#f8fbff] p-5 shadow-sm">
                  <div className="flex gap-4">
                    <div className="mt-1 grid size-9 shrink-0 place-items-center rounded-xl bg-[#101522] text-white">
                      <CheckCircle2 size={17} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#101522]">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#536075]">{body}</p>
                    </div>
                  </div>
                </PremiumCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-b border-[#dfe6f2] bg-[#f5f7fb] py-18">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[var(--digit-accent)]">{home.workflowEyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#101522] sm:text-4xl">{home.workflowTitle}</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#536075]">{home.workflowBody}</p>
          </Reveal>
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {home.workflowSteps.map(([title, body], index) => {
              const number = `0${index + 1}`;
              return (
                <Reveal key={title} delay={index * 0.07}>
                  <PremiumCard className="relative overflow-hidden rounded-2xl border border-[#dfe6f2] bg-white p-6 shadow-sm">
                    <div className="absolute right-5 top-4 text-5xl font-semibold text-[#edf2fb]">{number}</div>
                    <div className="relative grid size-11 place-items-center rounded-xl bg-[var(--digit-accent-soft)] text-[var(--digit-accent)]">
                      {index === 0 ? <BriefcaseBusiness size={20} /> : index === 1 ? <ShieldCheck size={20} /> : <UserCheck size={20} />}
                    </div>
                    <h3 className="relative mt-6 font-semibold text-[#101522]">{title}</h3>
                    <p className="relative mt-2 text-sm leading-6 text-[#536075]">{body}</p>
                  </PremiumCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-[#dfe6f2] bg-white py-18">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--digit-accent)]">{home.servicesEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#101522] sm:text-4xl">{home.servicesTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-[#536075]">{home.servicesBody}</p>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.services.map(([title, body], index) => {
              const Icon = serviceIcons[index];
              return (
                <Reveal key={title} delay={(index % 3) * 0.05}>
                  <PremiumCard className="group h-full rounded-2xl border border-[#dfe6f2] bg-white p-5 shadow-sm transition hover:border-[#c9d5e8] hover:shadow-lg hover:shadow-slate-950/6">
                    <div className={`grid size-11 place-items-center rounded-xl ${serviceTones[index]}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-5 font-semibold text-[#101522]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#536075]">{body}</p>
                  </PremiumCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[#202a3d] bg-[#101522] py-18 text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_460px] lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold text-[#9db8ff]">{home.managersEyebrow}</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-normal sm:text-4xl">{home.managersTitle}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#b8c3d6]">{home.managersBody}</p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
            {home.managerBenefits.map(([title, body]) => (
              <div key={title} className="flex gap-3 border-b border-white/10 py-4 first:pt-0 last:border-0 last:pb-0">
                <BadgeCheck size={18} className="mt-0.5 shrink-0 text-[#f5b84b]" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-[#b8c3d6]">{body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f5f7fb] py-18">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <Reveal className="rounded-3xl border border-[#dfe6f2] bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-[var(--digit-accent)]">{home.workerEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#101522]">{home.workerTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#536075]">{home.workerBody}</p>
          </Reveal>
          <Reveal delay={0.08} className="flex items-center rounded-3xl border border-[#dfe6f2] bg-white p-6 shadow-sm">
            <LinkButton href={`/${locale}/worker/apply`} variant="dark" className="h-12 w-full rounded-xl">
              {home.workerCta}
              <ArrowRight size={17} />
            </LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
