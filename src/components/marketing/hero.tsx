"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";

const modes = {
  fix: {
    label: "Fix",
    eyebrow: "For businesses and customers",
    title: "Fix tech problems without searching around.",
    copy: "Post one request. DIGIT estimates it, reviews it, and routes it to the right local worker.",
    placeholder: "Website broken, laptop slow, logo needed...",
    cta: "Post a problem",
    href: "post-issue",
  },
  work: {
    label: "Work",
    eyebrow: "For verified workers",
    title: "Get local tech work without chasing clients.",
    copy: "Apply once, get approved, and receive manager-assigned jobs that fit your skills.",
    placeholder: "I do frontend, repair, design...",
    cta: "Apply as worker",
    href: "worker/apply",
  },
} as const;

type Mode = keyof typeof modes;

export function Hero({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<Mode>("fix");
  const active = modes[mode];

  return (
    <section
      className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-[#111111] px-5 py-7 text-white sm:px-8 lg:px-12"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(17,17,17,0.88) 0%, rgba(17,17,17,0.68) 44%, rgba(17,17,17,0.28) 100%), linear-gradient(180deg, rgba(17,17,17,0) 58%, rgba(17,17,17,0.84) 100%), url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=80')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-6xl flex-col">
        <Link
          href={`/${locale}/post-issue`}
          className="mt-2 flex items-center justify-between rounded-2xl border border-white/18 bg-white/16 px-5 py-4 text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/22"
        >
          <span className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full border border-white/22 bg-white/12">◇</span>
            Need a website, computer, design, or Wi-Fi fix in Batumi?
          </span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            Get started
            <ArrowRight size={18} />
          </span>
        </Link>

        <div className="flex flex-1 items-center">
          <div className="max-w-3xl">
          <div className="relative grid h-12 w-[280px] grid-cols-2 rounded-full border border-white/18 bg-white/24 p-1 shadow-sm backdrop-blur">
            <span
              className={`absolute top-1 h-10 w-[calc(50%-4px)] rounded-full bg-[#111111] ring-2 ring-white transition-transform duration-200 ${
                mode === "work" ? "translate-x-[calc(100%+0px)]" : "translate-x-0"
              }`}
            />
            {(Object.keys(modes) as Mode[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                className={`relative z-10 h-10 rounded-full text-xs font-semibold transition ${
                  mode === item ? "text-white" : "text-white/86 hover:text-white"
                }`}
              >
                {modes[item].label}
              </button>
            ))}
          </div>

          <p className="mt-10 text-xs font-semibold uppercase tracking-normal text-[#7ee26f]">{active.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-normal text-white sm:text-5xl lg:text-6xl">
            {active.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/88 sm:text-lg">{active.copy}</p>

          <div className="mt-8 max-w-2xl rounded-full bg-white p-1.5 shadow-xl shadow-black/20">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex min-h-11 flex-1 items-center gap-3 px-5 text-sm text-[#77776f]">
                <Search size={18} />
                <span className="truncate">{active.placeholder}</span>
              </div>
              <Link
                href={`/${locale}/${active.href}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#14a800] px-7 text-sm font-semibold text-white shadow-md shadow-[#14a800]/30 transition hover:bg-[#108a00]"
              >
                {active.cta}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          </div>
        </div>
      </div>
    </section>
  );
}
