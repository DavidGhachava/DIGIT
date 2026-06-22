"use client";

import { ArrowRight, BriefcaseBusiness, Search, Wrench } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

const modes = {
  fix: {
    label: "Fix",
    eyebrow: "For customers",
    title: "Get tech work done in Batumi.",
    copy: "Post the issue, see a starting estimate, and let a DIGIT manager assign the right verified worker.",
    placeholder: "I need to fix a website, laptop, Wi-Fi...",
    cta: "Get estimate",
    href: "post-issue",
  },
  work: {
    label: "Work",
    eyebrow: "For IT workers",
    title: "Find local jobs that match your skill.",
    copy: "Apply once, get verified by an admin, then receive assigned jobs from managers.",
    placeholder: "I can do websites, design, repair...",
    cta: "Apply to work",
    href: "worker/apply",
  },
} as const;

type Mode = keyof typeof modes;

export function Hero({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<Mode>("fix");
  const [showDock, setShowDock] = useState(false);
  const active = modes[mode];

  useEffect(() => {
    const onScroll = () => setShowDock(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-[#111111] text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-business-meeting-in-a-meeting-room-42644-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/58 to-black/22" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#111111] to-transparent" />

        <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-2xl border border-white/14 bg-white/16 p-4 text-white shadow-2xl shadow-black/20 backdrop-blur-md lg:max-w-6xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#14a800]">
                  <BriefcaseBusiness size={18} />
                </span>
                <p className="text-lg font-semibold">
                  Stop searching randomly. <span className="font-normal text-white/82">DIGIT routes the work.</span>
                </p>
              </div>
              <Link href={`/${locale}/post-issue`} className="inline-flex items-center gap-2 text-base font-semibold">
                Get started
                <ArrowRight size={22} />
              </Link>
            </div>
          </div>

          <div className="max-w-3xl">
            <div className="mb-8 inline-grid grid-cols-2 rounded-full bg-white/32 p-1.5 backdrop-blur-md">
              {(Object.keys(modes) as Mode[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`h-11 rounded-full px-12 text-base font-semibold transition ${
                    mode === item ? "bg-[#111111] text-white shadow-sm" : "text-white/86 hover:bg-white/15"
                  }`}
                >
                  {modes[item].label}
                </button>
              ))}
            </div>

            <p className="mb-4 text-lg font-semibold text-[#9be58f]">{active.eyebrow}</p>
            <h1 className="text-6xl font-semibold leading-[0.95] tracking-normal sm:text-7xl lg:text-8xl">{active.title}</h1>
            <p className="mt-7 max-w-2xl text-2xl font-medium leading-9 text-white/88">{active.copy}</p>

            <div className="mt-10 max-w-2xl rounded-full bg-white p-2 shadow-2xl shadow-black/30">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex min-h-13 flex-1 items-center gap-3 px-5 text-[#77776f]">
                  <Search size={20} />
                  <span>{active.placeholder}</span>
                </div>
                <Link
                  href={`/${locale}/${active.href}`}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#14a800] px-7 text-base font-semibold text-white transition hover:bg-[#108a00]"
                >
                  {active.cta}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className={`fixed left-1/2 top-3 z-50 hidden w-[min(520px,42vw)] -translate-x-1/2 rounded-full border border-white/10 bg-white p-1.5 shadow-2xl shadow-black/20 transition duration-300 lg:block ${
          showDock ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <Link href={`/${locale}/${active.href}`} className="flex h-10 items-center justify-between gap-3 pl-4 pr-1 text-sm text-[#5f5f5f]">
          <span className="flex items-center gap-2">
            <Wrench size={16} />
            {active.placeholder}
          </span>
          <span className="inline-flex h-8 items-center rounded-full bg-[#14a800] px-4 font-semibold text-white">{active.cta}</span>
        </Link>
      </div>
    </>
  );
}
