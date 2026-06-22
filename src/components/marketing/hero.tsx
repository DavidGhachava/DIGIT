import { ArrowRight, CheckCircle2, Clock3, Cpu, MapPin, MessageSquare, Radar, ShieldCheck, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { getDictionary, type Locale } from "@/lib/i18n";
import { MotionShell, StaggerItem } from "@/components/marketing/motion-shell";

const stepIcons = [ShieldCheck, Zap, MessageSquare];
const stepColors = ["#7c5cff", "var(--digit-accent)", "#f5b84b"];

export function Hero({ locale }: { locale: Locale }) {
  const { hero } = getDictionary(locale);

  return (
    <section className="relative isolate overflow-hidden border-b border-[#dfe6f2] bg-[#f5f7fb]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,color-mix(in_srgb,var(--digit-accent)_18%,transparent),transparent_34%),radial-gradient(circle_at_90%_18%,rgba(124,92,255,0.16),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f5f7fb_72%)]" />
      <div className="absolute left-1/2 top-0 -z-10 h-px w-[min(900px,80vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--digit-accent)]/50 to-transparent" />

      <div className="mx-auto grid min-h-[calc(100vh-4.25rem)] w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_500px] lg:px-8">
        <MotionShell className="max-w-3xl">
          <StaggerItem>
            <Badge className="mb-5 border-[#cfdaf0] bg-white/80 text-[#24324a] shadow-sm">
              <MapPin size={13} className="text-[var(--digit-accent)]" />
              {hero.eyebrow}
            </Badge>
          </StaggerItem>
          <StaggerItem>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] tracking-normal text-[#101522] sm:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#536075]">{hero.subtitle}</p>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href={`/${locale}/post-issue`} className="h-12 rounded-xl px-5">
                {hero.primary}
                <ArrowRight size={17} />
              </LinkButton>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-[#d8deea] bg-white/70 px-5 text-sm font-semibold text-[#111827] shadow-sm transition hover:border-[#b9c3d6] hover:bg-white"
              >
                {hero.secondary}
              </a>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-8 flex flex-wrap gap-3">
              {hero.proof.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#dbe4f4] bg-white/80 px-3 py-2 text-sm font-medium text-[#334155] shadow-sm"
                >
                  <CheckCircle2 size={15} className="text-[var(--digit-accent)]" />
                  {point}
                </span>
              ))}
            </div>
          </StaggerItem>
        </MotionShell>

        <MotionShell delay={0.12} className="relative">
          <div className="absolute -left-8 top-12 hidden h-28 w-28 rounded-full bg-[#f5b84b]/30 blur-3xl lg:block" />
          <div className="rounded-[28px] border border-white bg-white/70 p-2 shadow-2xl shadow-slate-950/12 backdrop-blur">
            <div className="overflow-hidden rounded-[22px] border border-[#dfe6f2] bg-[#101522] text-white">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-[#9fb2d2]">{hero.previewEyebrow}</p>
                  <h2 className="mt-1 text-lg font-semibold">{hero.previewTitle}</h2>
                </div>
                <div className="grid size-10 place-items-center rounded-xl bg-[var(--digit-accent)] shadow-lg shadow-blue-950/30">
                  <Radar size={19} />
                </div>
              </div>

              <div className="grid gap-3 p-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase text-[#f5b84b]">{hero.customerProblem}</p>
                      <h3 className="mt-2 text-xl font-semibold">{hero.issueTitle}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#b8c3d6]">{hero.issueBody}</p>
                    </div>
                    <span className="rounded-full bg-[#f5b84b] px-2.5 py-1 text-xs font-bold text-[#201500]">{hero.urgent}</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {hero.steps.map(([title, body], index) => {
                    const Icon = stepIcons[index];
                    const color = stepColors[index];
                    return (
                      <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                        <div className="grid size-9 place-items-center rounded-xl" style={{ backgroundColor: `color-mix(in srgb, ${color} 18%, transparent)`, color }}>
                          <Icon size={17} />
                        </div>
                        <p className="mt-3 text-sm font-semibold">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-[#a8b4ca]">{body}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-white p-4 text-[#111827]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 place-items-center rounded-xl bg-[var(--digit-accent-soft)] text-[var(--digit-accent)]">
                        <Cpu size={18} />
                      </div>
                      <div>
                        <p className="font-semibold">{hero.workerName}</p>
                        <p className="text-xs text-[#64748b]">{hero.workerRole}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--digit-accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--digit-accent-dark)]">
                      <Clock3 size={13} />
                      {hero.assigned}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionShell>
      </div>
    </section>
  );
}
