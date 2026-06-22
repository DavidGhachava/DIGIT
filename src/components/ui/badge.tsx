import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-[#dbe4f4] bg-white/85 px-2.5 py-1 text-xs font-medium text-[#334155]",
        className,
      )}
      {...props}
    />
  );
}
