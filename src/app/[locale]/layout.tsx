import { isLocale, type Locale } from "@/lib/i18n";

const rtlLocales: Locale[] = ["he", "ar"];

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const direction = isLocale(locale) && rtlLocales.includes(locale) ? "rtl" : "ltr";

  return (
    <div lang={locale} dir={direction}>
      {children}
    </div>
  );
}
