"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { JobStatus } from "@/types/database";

async function getUserContext() {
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

  return {
    supabase,
    userId: userData.user.id,
    role: profile?.role ?? "USER",
  };
}

function jobPath(locale: string, jobId: string, notice?: string) {
  return `/${locale}/jobs/${jobId}${notice ? `?notice=${notice}` : ""}`;
}

export async function sendJobMessage(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const jobId = String(formData.get("job_id") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  const { supabase, userId } = await getUserContext();

  if (!body) {
    redirect(jobPath(locale, jobId, "empty-message"));
  }

  const { error } = await supabase.from("messages").insert({
    job_id: jobId,
    sender_id: userId,
    body,
  });

  if (error) {
    redirect(jobPath(locale, jobId, "message-failed"));
  }

  revalidatePath(jobPath(locale, jobId));
  redirect(jobPath(locale, jobId, "message-sent"));
}

export async function setJobStatus(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const jobId = String(formData.get("job_id") ?? "");
  const status = String(formData.get("status") ?? "IN_PROGRESS") as JobStatus;
  const { supabase, userId, role } = await getUserContext();

  const { data: job } = await supabase.from("jobs").select("worker_id").eq("id", jobId).single();
  const isStaff = role === "MANAGER" || role === "ADMIN";
  const isAssignedWorker = job?.worker_id === userId;

  if (!isStaff && !isAssignedWorker) {
    redirect(jobPath(locale, jobId, "status-denied"));
  }

  const { error } = await supabase.from("jobs").update({ status }).eq("id", jobId);

  if (error) {
    redirect(jobPath(locale, jobId, "status-failed"));
  }

  revalidatePath(jobPath(locale, jobId));
  revalidatePath(`/${locale}/dashboard`);
  revalidatePath(`/${locale}/worker/jobs`);
  revalidatePath(`/${locale}/admin`);
  redirect(jobPath(locale, jobId, "status-updated"));
}

export async function assignWorkerFromJob(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const jobId = String(formData.get("job_id") ?? "");
  const workerId = String(formData.get("worker_id") ?? "");
  const { supabase, userId, role } = await getUserContext();

  if (role !== "MANAGER" && role !== "ADMIN") {
    redirect(jobPath(locale, jobId, "assign-denied"));
  }

  if (!workerId) {
    redirect(jobPath(locale, jobId, "no-worker-selected"));
  }

  const { data: workerProfile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", workerId)
    .single();

  if (workerProfile?.role !== "WORKER") {
    redirect(jobPath(locale, jobId, "assign-failed"));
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
    redirect(jobPath(locale, jobId, "assign-failed"));
  }

  revalidatePath(jobPath(locale, jobId));
  revalidatePath(`/${locale}/dashboard`);
  revalidatePath(`/${locale}/worker/jobs`);
  revalidatePath(`/${locale}/admin`);
  redirect(jobPath(locale, jobId, "worker-assigned"));
}
