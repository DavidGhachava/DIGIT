import { CreditCard, FileText, SearchCheck, UserCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { LinkButton } from "@/components/ui/button";

const steps = [
  ["Post the issue", "Explain the problem, add a photo, phone number, and location.", FileText],
  ["Instant estimate", "The app shows a simple starting price based on the service type.", SearchCheck],
  ["Pay and submit", "For the demo, payment is not charged yet. The request still goes to managers.", CreditCard],
  ["Manager assigns", "A manager reviews the request and sends it to a verified worker.", UserCheck],
];

export function SimpleProcess({ locale }: { locale: Locale }) {
  return (
    <section id="how-it-works" className="bg-[#f7f7f2] px-5 py-20 sm:px-8 lg:min-h-[80vh] lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase text-[#14a800]">Simple flow</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#111111]">From problem to worker</h2>
            <p className="mt-3 text-sm leading-6 text-[#5f5f5f]">
              The user experience stays simple. The manager side keeps the Upwork-style review and assignment control.
            </p>
            <LinkButton href={`/${locale}/post-issue`} className="mt-5 h-10 rounded-full">
              Post a problem
            </LinkButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map(([title, body, Icon], index) => (
              <article key={title as string} className="rounded-2xl border border-[#deded7] bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="grid size-9 place-items-center rounded-xl bg-[#14a800] text-white">
                    <Icon size={17} />
                  </div>
                  <span className="text-xs font-semibold text-[#9a9a91]">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#111111]">{title as string}</h3>
                <p className="mt-2 text-xs leading-5 text-[#5f5f5f]">{body as string}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
