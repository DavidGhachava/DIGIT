import { notFound } from "next/navigation";
import { Hero } from "@/components/marketing/hero";
import { ServiceSections } from "@/components/marketing/service-sections";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <>
      <SiteHeader locale={locale as Locale} />
      <main>
        <Hero locale={locale as Locale} />
        <ServiceSections locale={locale} />
      </main>
      <SiteFooter locale={locale as Locale} />
    </>
  );
}
