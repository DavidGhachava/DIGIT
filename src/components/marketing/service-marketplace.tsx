"use client";

import { ArrowRight, CheckCircle2, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { serviceCatalog } from "@/components/marketing/service-catalog";

export function ServiceMarketplace({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.marketplace;
  const services = dict.order.services.map(([title, price, summary], index) => ({
    title,
    price,
    summary,
    icon: serviceCatalog[index]?.icon ?? serviceCatalog[0].icon,
  }));
  const [activeIndex, setActiveIndex] = useState(1);
  const active = services[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section id="services" className="bg-white px-5 py-20 sm:px-8 lg:min-h-screen lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase text-[#14a800]">{text.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#111111] sm:text-4xl">{text.title}</h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            const selected = index === activeIndex;
            return (
              <button
                key={service.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`min-h-36 rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-[#14a800] bg-[#f4fbf2] shadow-md shadow-[#14a800]/10"
                    : "border-[#deded7] bg-white hover:-translate-y-0.5 hover:border-[#14a800]/60 hover:shadow-md"
                }`}
              >
                <Icon className="text-[#14a800]" size={23} />
                <h3 className="mt-4 text-base font-semibold leading-tight text-[#111111]">{service.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#5f5f5f]">{service.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl border border-[#deded7] bg-[#f7f7f2] p-4 lg:p-6">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr_250px]">
            <div>
              <div className="grid size-10 place-items-center rounded-2xl bg-[#14a800] text-white">
                <ActiveIcon size={20} />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-[#111111]">{active.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5f5f5f]">{active.summary}</p>
              <div className="mt-4 inline-flex rounded-full bg-[#111111] px-3 py-1 text-xs font-semibold text-white">
                {text.estimate} {active.price}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-sm font-semibold text-[#111111]">{text.includedExamples}</p>
                <span className="mt-3 flex items-start gap-2 text-xs leading-5 text-[#4f4f49]">
                  <CheckCircle2 size={15} className="mt-1 shrink-0 text-[#14a800]" />
                  {active.summary}
                </span>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-sm font-semibold text-[#111111]">{text.possibleWorkers}</p>
                <span className="mt-3 flex items-start gap-2 text-xs leading-5 text-[#4f4f49]">
                  <UsersRound size={15} className="mt-1 shrink-0 text-[#14a800]" />
                  DIGIT
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#111111] p-4 text-white">
              <div>
                <p className="text-xs font-semibold text-[#9be58f]">{text.nextStep}</p>
                <p className="mt-2 text-xl font-semibold">{text.postIssue}</p>
                <p className="mt-2 text-xs leading-5 text-white/68">{text.managerReviews}</p>
              </div>
              <Link
                href={`/${locale}/post-issue`}
                className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#14a800] px-4 text-sm font-semibold text-white transition hover:bg-[#108a00]"
              >
                {text.continue}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
