import { BriefcaseBusiness, Mail, MapPin, Phone } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { footer } = getDictionary(locale);

  return (
    <footer className="border-t border-[#dfe6f2] bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] lg:px-12">
        <div>
          <a href={`/${locale}`} className="inline-flex items-center gap-2 text-base font-bold text-[#101522]">
            <span className="grid size-9 place-items-center rounded-xl bg-[#101522] text-white">
              <BriefcaseBusiness size={17} />
            </span>
            DIGIT
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#536075]">{footer.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#101522]">{footer.product}</h3>
          <div className="mt-4 grid gap-3 text-sm text-[#536075]">
            <a href={`/${locale}/post-issue`} className="hover:text-[var(--digit-accent)]">{footer.postProblem}</a>
            <a href={`/${locale}/dashboard`} className="hover:text-[var(--digit-accent)]">{footer.myRequests}</a>
            <a href={`/${locale}/worker/apply`} className="hover:text-[var(--digit-accent)]">{footer.applyWorker}</a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#101522]">{footer.company}</h3>
          <div className="mt-4 grid gap-3 text-sm text-[#536075]">
            <a href={`/${locale}#services`} className="hover:text-[var(--digit-accent)]">{footer.services}</a>
            <a href={`/${locale}#how-it-works`} className="hover:text-[var(--digit-accent)]">{footer.howItWorks}</a>
            <a href={`/${locale}#for-businesses`} className="hover:text-[var(--digit-accent)]">{footer.forBusinesses}</a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#101522]">{footer.contact}</h3>
          <div className="mt-4 grid gap-3 text-sm text-[#536075]">
            <span className="inline-flex items-center gap-2"><MapPin size={15} /> {footer.location}</span>
            <span className="inline-flex items-center gap-2"><Phone size={15} /> {footer.phone}</span>
            <span className="inline-flex items-center gap-2"><Mail size={15} /> {footer.email}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#edf1f7] py-5">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 text-xs text-[#64748b] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>{footer.copyright}</p>
          <p>{footer.languageReady}</p>
        </div>
      </div>
    </footer>
  );
}
