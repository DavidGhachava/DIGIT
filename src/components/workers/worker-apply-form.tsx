"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { createClient } from "@/lib/supabase/client";

export function WorkerApplyForm({ locale }: { locale: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true);
    setMessage(null);

    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      router.push(`/${locale}/login`);
      return;
    }

    const fullName = String(formData.get("full_name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const skills = String(formData.get("skills") ?? "")
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
    const experience = String(formData.get("experience") ?? "").trim();
    const portfolioUrl = String(formData.get("portfolio") ?? "").trim() || null;

    await supabase.from("profiles").update({ full_name: fullName, phone }).eq("id", userData.user.id);

    const { error } = await supabase.from("worker_applications").upsert({
      user_id: userData.user.id,
      skills,
      experience,
      portfolio_url: portfolioUrl,
      status: "PENDING",
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Application submitted. A manager/admin can review it in Supabase for now.");
  }

  return (
    <form action={onSubmit} className="rounded-xl border border-zinc-200 bg-zinc-50 p-5">
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="full_name">Full name</Label>
            <Input id="full_name" name="full_name" required placeholder="Your name" />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" placeholder="+995 ..." />
          </div>
        </div>
        <div>
          <Label htmlFor="skills">Skills</Label>
          <Input id="skills" name="skills" required placeholder="Frontend, backend, Windows repair, design..." />
        </div>
        <div>
          <Label htmlFor="experience">Experience</Label>
          <Textarea id="experience" name="experience" required minLength={20} maxLength={3000} placeholder="Tell managers what you can actually do." />
        </div>
        <div>
          <Label htmlFor="portfolio">Portfolio or social link</Label>
          <Input id="portfolio" name="portfolio" placeholder="https://..." />
        </div>
        {message ? <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p> : null}
        <Button type="submit" className="h-12" disabled={isSubmitting}>
          <ShieldCheck size={17} />
          {isSubmitting ? "Sending..." : "Send application"}
        </Button>
      </div>
    </form>
  );
}
