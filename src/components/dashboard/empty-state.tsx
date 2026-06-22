import { ClipboardPlus } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export function EmptyState({ locale }: { locale: string }) {
  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center">
      <ClipboardPlus className="mx-auto text-zinc-500" />
      <h2 className="mt-4 text-lg font-semibold text-zinc-950">No requests yet</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-600">
        Post your first IT problem. After you submit it, a manager reviews it and assigns the right worker.
      </p>
      <LinkButton href={`/${locale}/post-issue`} className="mt-5">
        Post an issue
      </LinkButton>
    </div>
  );
}
