import { notFound } from "next/navigation";
import { Hero } from "@/components/marketing/hero";
import { ServiceMarketplace } from "@/components/marketing/service-marketplace";
import { SimpleProcess } from "@/components/marketing/simple-process";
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
      <SiteHeader locale={locale as Locale} variant="dark" />
      <main>
        <Hero locale={locale as Locale} />
        <ServiceMarketplace locale={locale as Locale} />
        <SimpleProcess locale={locale as Locale} />
      </main>
      <SiteFooter locale={locale as Locale} />
    </>
  );
}
