import { ArrowRight, CheckCircle2, CreditCard, MapPin, Search } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { LinkButton } from "@/components/ui/button";

const examples = ["Website is broken", "Wi-Fi not working", "Need a menu design"];

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="border-b border-[#deded7] bg-[#f7f7f2] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl gap-10 lg:grid-cols-[1fr_470px] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#deded7] bg-white px-4 py-2 text-sm font-semibold text-[#111111]">
            <MapPin size={16} className="text-[#14a800]" />
            Batumi-first IT service marketplace
          </div>
          <h1 className="mt-7 max-w-4xl text-6xl font-semibold leading-[0.95] tracking-normal text-[#111111] sm:text-7xl">
            Get local IT work done without chasing people.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#4f4f49]">
            Post a problem like ordering a ride. DIGIT estimates the starting price, sends it to managers, and assigns a
            verified worker for the job.
          </p>

          <div className="mt-8 max-w-2xl rounded-full border border-[#d0d0c8] bg-white p-2 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex min-h-12 flex-1 items-center gap-3 px-4 text-[#7a7a72]">
                <Search size={19} />
                <span>I need help with a website, laptop, design...</span>
              </div>
              <LinkButton href={`/${locale}/post-issue`} className="h-12 rounded-full px-6">
                Get estimate
                <ArrowRight size={17} />
              </LinkButton>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {examples.map((example) => (
              <span key={example} className="rounded-full border border-[#deded7] bg-white px-3 py-1.5 text-sm text-[#4f4f49]">
                {example}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-[#deded7] bg-white p-5 shadow-xl shadow-black/8">
          <div className="rounded-[1.5rem] bg-[#111111] p-5 text-white">
            <p className="text-sm font-semibold text-[#14a800]">Example estimate</p>
            <h2 className="mt-3 text-3xl font-semibold">Cafe website stopped working</h2>
            <p className="mt-3 text-sm leading-6 text-white/68">Category: Website Maintenance · Location: Batumi</p>

            <div className="mt-6 grid gap-3">
              {[
                ["Starting price", "from 40 GEL", CreditCard],
                ["Manager review", "before assignment", CheckCircle2],
                ["Worker match", "website maintainer", CheckCircle2],
              ].map(([label, value, Icon]) => (
                <div key={label as string} className="flex items-center justify-between rounded-2xl bg-white/[0.08] p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-full bg-[#14a800] text-white">
                      <Icon size={17} />
                    </div>
                    <span className="text-sm text-white/72">{label as string}</span>
                  </div>
                  <span className="text-sm font-semibold">{value as string}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
