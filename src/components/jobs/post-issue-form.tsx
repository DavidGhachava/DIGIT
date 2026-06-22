"use client";

import { useState } from "react";
import { Camera, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { createClient } from "@/lib/supabase/client";
import type { JobCategory } from "@/types/database";

const categoryMap: Record<string, JobCategory> = {
  "Computer & Office IT Support": "COMPUTER_REPAIR",
  "Website Development": "WEBSITE",
  "Website Maintenance": "WEBSITE",
  "UI/UX Design": "DESIGN",
  "Graphic Design": "DESIGN",
  "Social Media Content": "SOCIAL_MEDIA",
  "Digital Marketing Setup": "SOCIAL_MEDIA",
  "Network & Wi-Fi Setup": "NETWORKING",
  "Security & Accounts": "OTHER",
  "Photo & Video Editing": "DESIGN",
  "App Development / Maintenance": "APP",
  Other: "OTHER",
};

const categoryPrices: Record<string, string> = {
  "Computer & Office IT Support": "from 30 GEL",
  "Website Development": "from 150 GEL",
  "Website Maintenance": "from 40 GEL",
  "UI/UX Design": "from 120 GEL",
  "Graphic Design": "from 50 GEL",
  "Social Media Content": "from 60 GEL",
  "Digital Marketing Setup": "from 80 GEL",
  "Network & Wi-Fi Setup": "from 50 GEL",
  "Security & Accounts": "from 45 GEL",
  "Photo & Video Editing": "from 35 GEL",
  "App Development / Maintenance": "from 150 GEL",
  Other: "manager estimate",
};

export function PostIssueForm({ locale, defaultPhone = "" }: { locale: string; defaultPhone?: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Website Maintenance");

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
        description,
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
    <form action={onSubmit} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="grid gap-5">
        <div>
          <Label htmlFor="title">Short title</Label>
          <Input id="title" name="title" required minLength={4} maxLength={120} placeholder="Restaurant website checkout is broken" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="category">Category</Label>
            <select
              id="category"
              name="category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="h-11 w-full rounded-lg border border-[#d0d0c8] bg-white px-3 text-sm text-[#111111] outline-none focus:border-[#14a800] focus:ring-2 focus:ring-[#e9f7e7]"
            >
              {Object.keys(categoryMap).map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" placeholder="Batumi, street or area" />
          </div>
        </div>
        <div>
          <Label htmlFor="contact_phone">Contact phone</Label>
          <Input
            id="contact_phone"
            name="contact_phone"
            type="tel"
            defaultValue={defaultPhone}
            placeholder="+995 555 12 34 56"
          />
          <p className="mt-2 text-xs text-[#5d706b]">
            Managers and assigned workers use this if they need quick clarification.
          </p>
        </div>
        <div className="rounded-2xl border border-[#d0d0c8] bg-[#f7f7f2] p-4">
          <p className="text-xs font-semibold uppercase text-[#5f5f5f]">Instant estimate</p>
          <p className="mt-1 text-2xl font-semibold text-[#111111]">{categoryPrices[selectedCategory]}</p>
          <p className="mt-2 text-xs leading-5 text-[#5f5f5f]">
            Final price can change after manager review. Payment is not active in this demo yet.
          </p>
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
        <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#14a800]/40 bg-[#e9f7e7] p-6 text-center">
          <Camera className="text-[#14a800]" />
          <span className="mt-3 text-sm font-medium text-[#14211f]">Upload image or screenshot</span>
          <span className="mt-1 text-xs text-[#5f5f5f]">PNG, JPG, or WEBP</span>
          <input name="image" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" />
        </label>
        {message ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}
        <Button type="submit" className="h-12" disabled={isSubmitting}>
          <Send size={17} />
          {isSubmitting ? "Submitting..." : "Submit estimate request"}
        </Button>
      </div>
    </form>
  );
}
