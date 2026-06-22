import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  SUBMITTED: "border-sky-200 bg-sky-50 text-sky-800",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-800",
  ASSIGNED: "border-indigo-200 bg-indigo-50 text-indigo-800",
  IN_PROGRESS: "border-violet-200 bg-violet-50 text-violet-800",
  COMPLETED: "border-emerald-200 bg-emerald-50 text-emerald-800",
  CANCELLED: "border-zinc-200 bg-zinc-100 text-zinc-600",
  PENDING: "border-amber-200 bg-amber-50 text-amber-800",
  APPROVED: "border-emerald-200 bg-emerald-50 text-emerald-800",
  REJECTED: "border-red-200 bg-red-50 text-red-800",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge className={cn(statusStyles[status])}>{status.replaceAll("_", " ")}</Badge>;
}
