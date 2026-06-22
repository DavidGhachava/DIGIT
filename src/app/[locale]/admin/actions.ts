"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { JobStatus } from "@/types/database";

async function getStaffContext() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    throw new Error("You must be signed in.");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (profile?.role !== "MANAGER" && profile?.role !== "ADMIN") {
    throw new Error("Only managers and admins can use this action.");
  }

  return { supabase, userId: userData.user.id, role: profile.role };
}

export async function updateJobStatus(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const jobId = String(formData.get("job_id") ?? "");
  const status = String(formData.get("status") ?? "UNDER_REVIEW") as JobStatus;
  const { supabase, userId } = await getStaffContext();

  const { error } = await supabase
    .from("jobs")
    .update({
      status,
      manager_id: userId,
    })
    .eq("id", jobId);

  if (error) {
    redirect(`/${locale}/admin?notice=job-update-failed`);
  }

  revalidatePath(`/${locale}/admin`);
  revalidatePath(`/${locale}/dashboard`);
  redirect(`/${locale}/admin?notice=job-updated`);
}

export async function assignWorker(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const jobId = String(formData.get("job_id") ?? "");
  const workerId = String(formData.get("worker_id") ?? "");
  const { supabase, userId } = await getStaffContext();

  if (!workerId) {
    redirect(`/${locale}/admin?notice=no-worker-selected`);
  }

  const { data: workerProfile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", workerId)
    .single();

  if (workerProfile?.role !== "WORKER") {
    redirect(`/${locale}/admin?notice=worker-assign-failed`);
  }

  const { error } = await supabase
    .from("jobs")
    .update({
      worker_id: workerId,
      manager_id: userId,
      status: "ASSIGNED",
    })
    .eq("id", jobId);

  if (error) {
    redirect(`/${locale}/admin?notice=worker-assign-failed`);
  }

  revalidatePath(`/${locale}/admin`);
  revalidatePath(`/${locale}/dashboard`);
  redirect(`/${locale}/admin?notice=worker-assigned`);
}

export async function reviewWorkerApplication(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const applicationId = String(formData.get("application_id") ?? "");
  const applicantId = String(formData.get("applicant_id") ?? "");
  const decision = String(formData.get("decision") ?? "REJECTED");
  const { supabase, userId, role } = await getStaffContext();

  if (decision === "APPROVED") {
    if (role !== "ADMIN") {
      redirect(`/${locale}/admin?notice=admin-required`);
    }

    if (applicantId === userId) {
      redirect(`/${locale}/admin?notice=cannot-approve-self`);
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .update({ role: "WORKER" })
      .eq("id", applicantId);

    if (profileError) {
      redirect(`/${locale}/admin?notice=worker-approval-failed`);
    }
  }

  const { error: applicationError } = await supabase
    .from("worker_applications")
    .update({
      status: decision === "APPROVED" ? "APPROVED" : "REJECTED",
      reviewed_by: userId,
    })
    .eq("id", applicationId);

  if (applicationError) {
    redirect(`/${locale}/admin?notice=worker-review-failed`);
  }

  revalidatePath(`/${locale}/admin`);
  revalidatePath(`/${locale}/dashboard`);
  redirect(`/${locale}/admin?notice=${decision === "APPROVED" ? "worker-approved" : "worker-rejected"}`);
}
