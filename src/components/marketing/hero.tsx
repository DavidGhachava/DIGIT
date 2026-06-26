"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";

const modes = {
  fix: {
    label: "Fix",
    eyebrow: "For businesses and customers",
    title: "Order local tech help in minutes.",
    copy: "Choose a service, see the fixed starting price, and send the request to a manager.",
    cta: "Post a problem",
    href: "post-issue",
  },
  work: {
    label: "Work",
    eyebrow: "For verified workers",
    title: "Get local tech work without chasing clients.",
    copy: "Apply once, get approved, and receive manager-assigned jobs that fit your skills.",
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
      className="relative min-h-[calc(100svh-64px)] overflow-hidden bg-[#111111] px-4 py-5 text-white sm:px-8 sm:py-7 lg:px-12"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(17,17,17,0.88) 0%, rgba(17,17,17,0.68) 44%, rgba(17,17,17,0.28) 100%), linear-gradient(180deg, rgba(17,17,17,0) 58%, rgba(17,17,17,0.84) 100%), url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=80')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="mx-auto flex min-h-[calc(100svh-104px)] w-full max-w-6xl flex-col sm:min-h-[calc(100vh-120px)]">
        <Link
          href={`/${locale}/post-issue`}
          className="mt-2 flex items-center justify-between gap-4 rounded-2xl border border-white/18 bg-white/16 px-4 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/22 sm:px-5 sm:py-4"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/22 bg-white/12 text-xs">
              D
            </span>
            <span className="min-w-0 leading-5 sm:truncate">
              Need a website, computer, design, or Wi-Fi fix in Batumi?
            </span>
          </span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            Get started
            <ArrowRight size={18} />
          </span>
        </Link>

        <div className="flex flex-1 items-center py-10 sm:py-0">
          <div className="max-w-3xl">
            <div className="relative grid h-12 w-full max-w-[280px] grid-cols-2 rounded-full border border-white/18 bg-white/24 p-1 shadow-sm backdrop-blur">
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

            <p className="mt-8 text-xs font-semibold uppercase tracking-normal text-[#7ee26f] sm:mt-10">
              {active.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-[1.05] tracking-normal text-white sm:text-5xl lg:text-6xl">
              {active.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/88 sm:text-lg sm:leading-7">
              {active.copy}
            </p>

            <Link
              href={`/${locale}/${active.href}`}
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#14a800] px-7 text-sm font-semibold text-white shadow-md shadow-[#14a800]/30 transition hover:bg-[#108a00] sm:mt-8"
            >
              {active.cta}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
