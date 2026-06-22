"use client";

import { useState } from "react";
import { Camera, CheckCircle2, CreditCard, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { createClient } from "@/lib/supabase/client";
import type { JobCategory } from "@/types/database";

const categories: Array<{ label: string; db: JobCategory; price: string; hint: string }> = [
  { label: "Computer & Office IT Support", db: "COMPUTER_REPAIR", price: "from 30 GEL", hint: "PC, printer, Wi-Fi, software, slow computer" },
  { label: "Website Development", db: "WEBSITE", price: "from 150 GEL", hint: "New website, landing page, booking form, app feature" },
  { label: "Website Maintenance", db: "WEBSITE", price: "from 40 GEL", hint: "Text edits, bugs, mobile fixes, hosting/domain issues" },
  { label: "UI/UX Design", db: "DESIGN", price: "from 120 GEL", hint: "Website/app screens, dashboard, redesign, prototype" },
  { label: "Graphic Design", db: "DESIGN", price: "from 50 GEL", hint: "Logo, menu, poster, banner, business card" },
  { label: "Social Media Content", db: "SOCIAL_MEDIA", price: "from 60 GEL", hint: "Instagram setup, posts, reels, captions, promotions" },
  { label: "Digital Marketing Setup", db: "SOCIAL_MEDIA", price: "from 80 GEL", hint: "Google Business, ads setup, basic SEO" },
  { label: "Network & Wi-Fi Setup", db: "NETWORKING", price: "from 50 GEL", hint: "Router, printer network, CCTV internet, cables" },
  { label: "Security & Accounts", db: "OTHER", price: "from 45 GEL", hint: "Email recovery, company emails, passwords, backups" },
  { label: "Photo & Video Editing", db: "DESIGN", price: "from 35 GEL", hint: "Product photos, food edits, promo videos, thumbnails" },
  { label: "App Development / Maintenance", db: "APP", price: "from 150 GEL", hint: "Small app, prototype, app bugs, feature updates" },
  { label: "Other", db: "OTHER", price: "manager estimate", hint: "Anything else connected to IT or digital work" },
];

const categoryMap = Object.fromEntries(categories.map((category) => [category.label, category.db])) as Record<string, JobCategory>;
const categoryPrices = Object.fromEntries(categories.map((category) => [category.label, category.price])) as Record<string, string>;

export function PostIssueForm({ locale, defaultPhone = "" }: { locale: string; defaultPhone?: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Website Maintenance");
  const activeCategory = categories.find((category) => category.label === selectedCategory) ?? categories[2];

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true);
    setMessage(null);

    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      router.push(`/${locale}/login?next=/${locale}/post-issue`);
      return;
    }

    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const location = String(formData.get("location") ?? "Batumi").trim() || "Batumi";
    const contactPhone = String(formData.get("contact_phone") ?? "").trim() || null;
    const categoryLabel = String(formData.get("category") ?? "Other");
    const image = formData.get("image");

    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .insert({
        user_id: userData.user.id,
        title,
        description: `${description}\n\nStarting estimate: ${categoryPrices[categoryLabel] ?? "manager estimate"}`,
        location,
        contact_phone: contactPhone,
        category: categoryMap[categoryLabel] ?? "OTHER",
      })
      .select("id")
      .single();

    if (jobError || !job) {
      setMessage(jobError?.message ?? "Could not create the job.");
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
      <input type="hidden" name="category" value={selectedCategory} />
      <div className="grid gap-5">
        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#14a800] text-xs font-semibold text-white">1</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">Choose the service</h2>
              <p className="text-xs text-[#5f5f5f]">This sets the starting estimate.</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {categories.slice(0, 10).map((category) => (
              <label
                key={category.label}
                className={`cursor-pointer rounded-2xl border p-3 transition ${
                  selectedCategory === category.label ? "border-[#14a800] bg-[#f4fbf2]" : "border-[#deded7] hover:border-[#14a800]/60"
                }`}
              >
                <input
                  type="radio"
                  value={category.label}
                  checked={selectedCategory === category.label}
                  onChange={() => setSelectedCategory(category.label)}
                  className="sr-only"
                />
                <span className="block text-sm font-semibold text-[#111111]">{category.label}</span>
                <span className="mt-1 block text-xs leading-4 text-[#5f5f5f]">{category.hint}</span>
              </label>
            ))}
          </div>
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="mt-3 h-10 w-full rounded-lg border border-[#d0d0c8] bg-white px-3 text-sm text-[#111111] outline-none focus:border-[#14a800] focus:ring-2 focus:ring-[#e9f7e7]"
          >
            {categories.map((category) => (
              <option key={category.label}>{category.label}</option>
            ))}
          </select>
        </section>

        <section className="rounded-2xl border border-[#d0d0c8] bg-[#f7f7f2] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-[#5f5f5f]">Starting estimate</p>
              <p className="mt-1 text-2xl font-semibold text-[#111111]">{activeCategory.price}</p>
              <p className="mt-2 text-xs leading-5 text-[#5f5f5f]">{activeCategory.hint}</p>
            </div>
            <CreditCard className="mt-1 text-[#14a800]" />
          </div>
          <p className="mt-3 text-xs leading-5 text-[#5f5f5f]">
            Payment is not active in this demo. Final price can change after manager review.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#111111] text-xs font-semibold text-white">2</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">Explain the problem</h2>
              <p className="text-xs text-[#5f5f5f]">Keep it simple. A manager will review it.</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4">
            <div>
              <Label htmlFor="title">Short title</Label>
              <Input id="title" name="title" required minLength={4} maxLength={120} placeholder="Restaurant website checkout is broken" />
            </div>
            <div>
              <Label htmlFor="description">What happened?</Label>
              <Textarea
                id="description"
                name="description"
                required
                minLength={10}
                maxLength={3000}
                placeholder="Explain the issue, when it started, and what needs to be fixed."
              />
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-[#111111] text-xs font-semibold text-white">3</span>
            <div>
              <h2 className="text-sm font-semibold text-[#111111]">Contact and photo</h2>
              <p className="text-xs text-[#5f5f5f]">Useful for manager review and assignment.</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" placeholder="Batumi, street or area" />
            </div>
            <div>
              <Label htmlFor="contact_phone">Contact phone</Label>
              <Input id="contact_phone" name="contact_phone" type="tel" defaultValue={defaultPhone} placeholder="+995 555 12 34 56" />
            </div>
          </div>
          <label className="mt-4 flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#14a800]/40 bg-[#e9f7e7] p-4 text-center">
            <Camera className="text-[#14a800]" size={20} />
            <span className="mt-2 text-sm font-medium text-[#111111]">Upload image or screenshot</span>
            <span className="mt-1 text-xs text-[#5f5f5f]">PNG, JPG, or WEBP</span>
            <input name="image" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" />
          </label>
        </section>

        {message ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}

        <div className="rounded-2xl bg-[#111111] p-4 text-white">
          <p className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 size={16} className="text-[#9be58f]" />
            After submitting, managers see the request and assign a verified worker.
          </p>
          <Button type="submit" className="mt-4 h-11 w-full rounded-full" disabled={isSubmitting}>
            <Send size={17} />
            {isSubmitting ? "Submitting..." : "Submit estimate request"}
          </Button>
        </div>
      </div>
    </form>
  );
}
