"use client";

import { ArrowRight, CheckCircle2, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { serviceCatalog } from "@/components/marketing/service-catalog";

export function ServiceMarketplace({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = serviceCatalog[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section id="services" className="bg-[#111111] px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase text-[#14a800]">Choose what you need</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">Find the right local IT help</h2>
          <p className="mt-4 text-base leading-7 text-white/70">
            Pick a service like Upwork, then post the issue like Bolt: quick, simple, and routed to a manager.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {serviceCatalog.map((service, index) => {
            const Icon = service.icon;
            const selected = index === activeIndex;
            return (
              <button
                key={service.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`min-h-44 rounded-2xl border p-5 text-left transition ${
                  selected
                    ? "border-[#14a800] bg-[#202020] shadow-lg shadow-[#14a800]/10"
                    : "border-white/8 bg-[#2b2b2b] hover:border-[#14a800]/70 hover:bg-[#303030]"
                }`}
              >
                <Icon className="text-[#14a800]" size={34} />
                <h3 className="mt-8 text-xl font-semibold leading-tight">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/58">{service.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-3xl border border-white/10 bg-[#202020] p-6 shadow-2xl shadow-black/20 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr_280px]">
            <div>
              <div className="grid size-12 place-items-center rounded-2xl bg-[#14a800] text-white">
                <ActiveIcon size={24} />
              </div>
              <h3 className="mt-5 text-3xl font-semibold">{active.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/65">{active.summary}</p>
              <div className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold text-[#111111]">
                Estimated {active.price}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-white">Included examples</p>
                <div className="mt-3 grid gap-2">
                  {active.includes.map((item) => (
                    <span key={item} className="flex items-center gap-2 text-sm text-white/72">
                      <CheckCircle2 size={15} className="text-[#14a800]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Possible workers</p>
                <div className="mt-3 grid gap-2">
                  {active.workerTypes.map((item) => (
                    <span key={item} className="flex items-center gap-2 text-sm text-white/72">
                      <UsersRound size={15} className="text-[#14a800]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-white p-5 text-[#111111]">
              <div>
                <p className="text-sm font-semibold text-[#14a800]">Next step</p>
                <p className="mt-2 text-2xl font-semibold">Post the issue</p>
                <p className="mt-2 text-sm leading-6 text-[#5f5f5f]">
                  The app gives an estimate, then a manager reviews and assigns the right worker.
                </p>
              </div>
              <Link
                href={`/${locale}/post-issue`}
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#14a800] px-5 text-sm font-semibold text-white transition hover:bg-[#108a00]"
              >
                Continue
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
