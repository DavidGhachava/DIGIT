"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const preferredLanguage = String(formData.get("preferred_language") ?? locale).trim();
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    redirect(`/${locale}/login?next=/${locale}/profile`);
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: fullName || null,
      phone: phone || null,
      preferred_language: preferredLanguage,
    })
    .eq("id", userData.user.id);

  if (error) {
    redirect(`/${locale}/profile?notice=profile-failed`);
  }

  revalidatePath(`/${locale}/profile`);
  revalidatePath(`/${locale}/dashboard`);
  redirect(`/${locale}/profile?notice=profile-saved`);
}
