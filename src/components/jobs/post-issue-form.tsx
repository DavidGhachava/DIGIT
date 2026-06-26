"use client";

import { useState } from "react";
import { Camera, CheckCircle2, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { createClient } from "@/lib/supabase/client";
import type { JobCategory } from "@/types/database";

const services: Array<{ label: string; db: JobCategory; price: string; hint: string }> = [
  { label: "Computer / office help", db: "COMPUTER_REPAIR", price: "30 GEL", hint: "PC, printer, Wi-Fi, software, slow computer" },
  { label: "Website fix", db: "WEBSITE", price: "40 GEL", hint: "Broken button, text/image update, mobile issue, hosting/domain" },
  { label: "New website", db: "WEBSITE", price: "150 GEL", hint: "Business website, landing page, booking/menu page" },
  { label: "Design", db: "DESIGN", price: "50 GEL", hint: "Logo, menu, poster, banner, social post, UI screen" },
  { label: "Social media / marketing", db: "SOCIAL_MEDIA", price: "60 GEL", hint: "Instagram setup, posts, reels, Google Business, ads setup" },
  { label: "Network / Wi-Fi", db: "NETWORKING", price: "50 GEL", hint: "Router, office Wi-Fi, printer network, CCTV internet" },
  { label: "App help", db: "APP", price: "150 GEL", hint: "Small app, prototype, bug fix, feature update" },
  { label: "Other IT task", db: "OTHER", price: "Manager estimate", hint: "Anything else connected to digital or IT work" },
];

export function PostIssueForm({ locale, defaultPhone = "" }: { locale: string; defaultPhone?: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedService, setSelectedService] = useState(services[1]);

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
        description: `${description}\n\nFixed starting price: ${selectedService.price}\nService: ${selectedService.label}`,
        location,
        contact_phone: contactPhone,
        category: selectedService.db,
      })
      .select("id")
      .single();

    if (jobError || !job) {
      setMessage(jobError?.message ?? "Could not create the request.");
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
              <h2 className="text-sm font-semibold text-[#111111]">Choose help</h2>
              <p className="text-xs text-[#5f5f5f]">Fixed starting prices, like ordering a service.</p>
            </div>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {services.map((service) => (
              <button
                key={service.label}
                type="button"
                onClick={() => setSelectedService(service)}
                className={`rounded-2xl border p-3 text-left transition ${
                  selectedService.label === service.label ? "border-[#14a800] bg-[#f4fbf2]" : "border-[#deded7] hover:border-[#14a800]/60"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#111111]">{service.label}</span>
                  <span className="shrink-0 rounded-full bg-[#111111] px-2.5 py-1 text-xs font-semibold text-white">{service.price}</span>
                </span>
                <span className="mt-1 block text-xs leading-4 text-[#5f5f5f]">{service.hint}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#d0d0c8] bg-[#f7f7f2] p-4">
          <p className="text-xs font-semibold uppercase text-[#5f5f5f]">Selected</p>
          <p className="mt-1 text-xl font-semibold text-[#111111]">{selectedService.label}</p>
          <p className="mt-1 text-sm font-semibold text-[#14a800]">{selectedService.price}</p>
        </section>

        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#111111] text-xs font-semibold text-white">2</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">Describe it</h2>
              <p className="text-xs text-[#5f5f5f]">One short explanation is enough.</p>
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="description">What do you need fixed?</Label>
            <Textarea
              id="description"
              name="description"
              required
              minLength={8}
              maxLength={1200}
              placeholder="Example: My restaurant website button stopped working on phones."
              className="min-h-24"
            />
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#111111] text-xs font-semibold text-white">3</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">Contact</h2>
              <p className="text-xs text-[#5f5f5f]">So the manager can confirm details.</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="contact_phone">Phone</Label>
              <Input id="contact_phone" name="contact_phone" type="tel" defaultValue={defaultPhone} placeholder="+995 555 12 34 56" />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" placeholder="Batumi" />
            </div>
          </div>
          <label className="mt-4 flex min-h-20 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#14a800]/40 bg-[#e9f7e7] p-4 text-center">
            <Camera className="text-[#14a800]" size={20} />
            <span className="mt-2 text-sm font-medium text-[#111111]">Add photo if useful</span>
            <input name="image" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" />
          </label>
        </section>

        {message ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}

        <div className="rounded-2xl bg-[#111111] p-4 text-white">
          <p className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 size={16} className="text-[#9be58f]" />
            Submit once. A manager reviews and assigns the right worker.
          </p>
          <Button type="submit" className="mt-4 h-11 w-full rounded-full" disabled={isSubmitting}>
            <Send size={17} />
            {isSubmitting ? "Sending..." : `Order help - ${selectedService.price}`}
          </Button>
        </div>
      </div>
    </form>
  );
}
