import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { WorkerApplyForm } from "@/components/workers/worker-apply-form";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function WorkerApplyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <>
      <SiteHeader locale={locale as Locale} />
      <main className="bg-white px-4 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-medium text-emerald-700">Admin approval required</p>
            <h1 className="mt-2 text-4xl font-semibold text-zinc-950">Apply to become a DIGIT worker</h1>
            <p className="mt-4 leading-7 text-zinc-600">
              Workers do not receive jobs automatically. A manager or admin reviews skills, experience, and trust
              before granting the worker role.
            </p>
          </div>
          <WorkerApplyForm locale={locale} />
        </section>
      </main>
    </>
  );
}
