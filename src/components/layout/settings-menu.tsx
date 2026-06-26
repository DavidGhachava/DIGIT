"use client";

import { Check, ChevronDown, Languages, LogOut, Palette, Settings, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { signOut } from "@/app/auth/actions";
import { getDictionary, languageOptions, locales, type Locale } from "@/lib/i18n";

const themes = [
  { id: "blue", color: "#2563eb" },
  { id: "violet", color: "#7c5cff" },
  { id: "amber", color: "#d97706" },
  { id: "mono", color: "#111827" },
] as const;

type ThemeId = (typeof themes)[number]["id"];

type SettingsMenuProps = {
  locale: Locale;
  accountKey: string;
};

function localizedPath(pathname: string, nextLocale: Locale) {
  const parts = pathname.split("/");
  if (locales.includes(parts[1] as Locale)) {
    parts[1] = nextLocale;
    return parts.join("/") || `/${nextLocale}`;
  }
  return `/${nextLocale}`;
}

export function SettingsMenu({ locale, accountKey }: SettingsMenuProps) {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const storageKey = useMemo(() => `digit-theme:${accountKey}`, [accountKey]);
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === "undefined") {
      return "blue";
    }
    const saved = window.localStorage.getItem(storageKey) as ThemeId | null;
    return themes.some((item) => item.id === saved) ? saved! : "blue";
  });
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const dict = getDictionary(locale);
  const text = dict.settingsMenu;
  const currentLanguage = languageOptions.find((item) => item.code === locale) ?? languageOptions[0];

  useEffect(() => {
    window.localStorage.setItem(storageKey, theme);
    document.documentElement.setAttribute("data-digit-theme", theme);
  }, [storageKey, theme]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setLanguageOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-label={text.title}
        title={text.title}
        onClick={() => setOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-full border border-[#d0d0c8] bg-white text-[#111111] transition hover:border-[#111111] hover:bg-[#f7f7f2] sm:size-11"
      >
        <Settings size={17} />
      </button>

      {open ? (
        <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#d8deea] bg-white shadow-2xl shadow-slate-950/15 sm:top-13">
          <div className="border-b border-[#edf1f7] p-4">
            <p className="text-sm font-semibold text-[#101522]">{text.title}</p>
            <p className="mt-1 text-xs leading-5 text-[#64748b]">{text.subtitle}</p>
          </div>

          <div className="space-y-5 p-4">
            <section>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-[#64748b]">
                <Languages size={14} />
                {text.language}
              </div>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLanguageOpen((value) => !value)}
                  className="flex h-12 w-full items-center justify-between rounded-xl border border-[#d8deea] bg-white px-3 text-sm font-semibold text-[#111827] transition hover:bg-[#f8fbff]"
                >
                  <span className="flex flex-col items-start leading-tight">
                    <span>{currentLanguage.name}</span>
                    <span className="text-xs font-medium text-[#64748b]">{currentLanguage.nativeName}</span>
                  </span>
                  <ChevronDown size={16} className={languageOpen ? "rotate-180 transition" : "transition"} />
                </button>
                {languageOpen ? (
                  <div className="absolute left-0 right-0 top-14 z-10 overflow-hidden rounded-xl border border-[#d8deea] bg-white shadow-xl shadow-slate-950/10">
                    {languageOptions.map((language) => (
                      <Link
                        key={language.code}
                        href={localizedPath(pathname, language.code)}
                        onClick={() => {
                          setLanguageOpen(false);
                          setOpen(false);
                        }}
                        className="flex items-center justify-between px-3 py-2.5 text-sm transition hover:bg-[var(--digit-accent-soft)]"
                      >
                        <span>
                          <span className="font-semibold text-[#111827]">{language.name}</span>
                          <span className="ml-2 text-[#64748b]">{language.nativeName}</span>
                        </span>
                        {locale === language.code ? <Check size={16} className="text-[var(--digit-accent)]" /> : null}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>

            <section>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-[#64748b]">
                <Palette size={14} />
                {text.accentTheme}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {themes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className={`flex h-16 flex-col items-center justify-center gap-1 rounded-xl border text-xs font-semibold transition ${
                      theme === item.id ? "border-[var(--digit-accent)] bg-[var(--digit-accent-soft)]" : "border-[#d8deea] hover:bg-[#f8fbff]"
                    }`}
                  >
                    <span className="grid size-6 place-items-center rounded-full" style={{ backgroundColor: item.color }}>
                      {theme === item.id ? <Check size={14} className="text-white" /> : null}
                    </span>
                    {text.themeNames[item.id]}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs leading-5 text-[#64748b]">{text.savedTheme}</p>
            </section>

            <section className="grid gap-2">
              <Link
                href={`/${locale}/profile`}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#d8deea] px-3 text-sm font-semibold text-[#111827] transition hover:bg-[#f8fbff]"
                onClick={() => setOpen(false)}
              >
                <UserRound size={16} />
                {text.openAccount}
              </Link>
              <form action={signOut}>
                <input type="hidden" name="locale" value={locale} />
                <button className="inline-flex h-11 w-full items-center gap-2 rounded-xl bg-red-600 px-3 text-sm font-semibold text-white transition hover:bg-red-700">
                  <LogOut size={16} />
                  {text.signOut}
                </button>
              </form>
            </section>
          </div>
        </div>
      ) : null}
    </div>
  );
}
