"use client";

import { useState } from "react";
import { Camera, CheckCircle2, ChevronDown, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { getDictionary, isLocale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import type { JobCategory } from "@/types/database";

const serviceCategories: JobCategory[] = ["COMPUTER_REPAIR", "WEBSITE", "WEBSITE", "DESIGN", "SOCIAL_MEDIA", "NETWORKING", "APP", "OTHER"];

export function PostIssueForm({ locale, defaultPhone = "" }: { locale: string; defaultPhone?: string }) {
  const activeLocale = isLocale(locale) ? locale : "en";
  const { order } = getDictionary(activeLocale);
  const services = order.services.map(([label, price, hint], index) => ({
    label,
    price,
    hint,
    db: serviceCategories[index],
  }));
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedService, setSelectedService] = useState(services[1]);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true);
    setMessage(null);

    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      router.push(`/${locale}/login?next=/${locale}/post-issue`);
      return;
    }

    const description = String(formData.get("description") ?? "").trim();
    const location = String(formData.get("location") ?? "Batumi").trim() || "Batumi";
    const contactPhone = String(formData.get("contact_phone") ?? "").trim() || null;
    const image = formData.get("image");

    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .insert({
        user_id: userData.user.id,
        title: selectedService.label,
        description: `${description}\n\n${order.fixedStartingPrice}: ${selectedService.price}\n${order.service}: ${selectedService.label}`,
        location,
        contact_phone: contactPhone,
        category: selectedService.db,
      })
      .select("id")
      .single();

    if (jobError || !job) {
      setMessage(jobError?.message ?? order.couldNotCreate);
      setIsSubmitting(false);
      return;
    }

    if (image instanceof File && image.size > 0) {
      const ext = image.name.split(".").pop() || "jpg";
      const path = `${userData.user.id}/${job.id}/${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from("job-images").upload(path, image);

      if (!uploadError) {
        const { data: publicUrl } = supabase.storage.from("job-images").getPublicUrl(path);
        await supabase.from("job_images").insert({
          job_id: job.id,
          image_url: publicUrl.publicUrl,
        });
      }
    }

    setIsSubmitting(false);
    router.push(`/${locale}/dashboard?created=${job.id}`);
  }

  return (
    <form action={onSubmit} className="rounded-3xl border border-[#deded7] bg-white p-4 shadow-sm lg:p-5">
      <div className="grid gap-5">
        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#14a800] text-xs font-semibold text-white">1</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">{order.chooseTitle}</h2>
              <p className="text-xs text-[#5f5f5f]">{order.chooseCopy}</p>
            </div>
          </div>

          <div className="relative mt-4">
            <button
              type="button"
              onClick={() => setServiceMenuOpen((open) => !open)}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#14a800] bg-[#f4fbf2] p-3 text-left transition hover:bg-[#eef9eb]"
              aria-expanded={serviceMenuOpen}
            >
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="truncate text-sm font-semibold text-[#111111]">{selectedService.label}</span>
                  <span className="shrink-0 rounded-full bg-[#111111] px-2.5 py-1 text-xs font-semibold text-white">
                    {selectedService.price}
                  </span>
                </span>
                <span className="mt-1 block truncate text-xs text-[#5f5f5f]">{selectedService.hint}</span>
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-[#111111] transition ${serviceMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {serviceMenuOpen ? (
              <div className="absolute z-20 mt-2 max-h-72 w-full overflow-y-auto rounded-2xl border border-[#deded7] bg-white p-1.5 shadow-xl shadow-black/10">
                {services.map((service) => {
                  const selected = selectedService.label === service.label;
                  return (
                    <button
                      key={service.label}
                      type="button"
                      onClick={() => {
                        setSelectedService(service);
                        setServiceMenuOpen(false);
                      }}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        selected ? "bg-[#f4fbf2]" : "hover:bg-[#f7f7f2]"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-[#111111]">{service.label}</span>
                        <span className="mt-0.5 block truncate text-xs text-[#5f5f5f]">{service.hint}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[#111111] px-2.5 py-1 text-xs font-semibold text-white">
                        {service.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#111111] text-xs font-semibold text-white">2</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">{order.describeTitle}</h2>
              <p className="text-xs text-[#5f5f5f]">{order.describeCopy}</p>
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="description">{order.descriptionLabel}</Label>
            <Textarea
              id="description"
              name="description"
              required
              minLength={8}
              maxLength={1200}
              placeholder={order.descriptionPlaceholder}
              className="min-h-24"
            />
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#111111] text-xs font-semibold text-white">3</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">{order.contactTitle}</h2>
              <p className="text-xs text-[#5f5f5f]">{order.contactCopy}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="contact_phone">{order.phone}</Label>
              <Input id="contact_phone" name="contact_phone" type="tel" defaultValue={defaultPhone} placeholder={order.phonePlaceholder} />
            </div>
            <div>
              <Label htmlFor="location">{order.location}</Label>
              <Input id="location" name="location" placeholder={order.locationPlaceholder} />
            </div>
          </div>
          <label className="mt-4 flex min-h-20 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#14a800]/40 bg-[#e9f7e7] p-4 text-center">
            <Camera className="text-[#14a800]" size={20} />
            <span className="mt-2 text-sm font-medium text-[#111111]">{order.addPhoto}</span>
            <input name="image" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" />
          </label>
        </section>

        {message ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}

        <div className="rounded-2xl bg-[#111111] p-4 text-white">
          <p className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 size={16} className="text-[#9be58f]" />
            {order.footer}
          </p>
          <Button type="submit" className="mt-4 h-11 w-full rounded-full" disabled={isSubmitting}>
            <Send size={17} />
            {isSubmitting ? order.sending : `${order.submitPrefix} - ${selectedService.price}`}
          </Button>
        </div>
      </div>
    </form>
  );
}
