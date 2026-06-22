import { MessageSquareText, Send } from "lucide-react";
import { sendJobMessage } from "@/app/[locale]/jobs/[jobId]/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";

export type JobMessage = {
  id: string;
  sender_id: string;
  body: string;
  created_at: string;
};

export type MessageSender = {
  id: string;
  full_name: string | null;
  role: string;
};

export function MessagePanel({
  messages,
  locale,
  jobId,
  currentUserId,
  canSend,
  senders,
}: {
  messages: JobMessage[];
  locale: string;
  jobId: string;
  currentUserId: string;
  canSend: boolean;
  senders: MessageSender[];
}) {
  const senderById = new Map(senders.map((sender) => [sender.id, sender]));

  return (
    <section className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <MessageSquareText className="text-emerald-700" size={18} />
        <h2 className="text-lg font-semibold text-[#14211f]">Job messages</h2>
      </div>
      <div className="mt-5 space-y-3">
        {messages.length ? (
          messages.map((message) => {
            const mine = message.sender_id === currentUserId;
            const sender = senderById.get(message.sender_id);
            const label = mine ? "You" : sender?.full_name || sender?.role || "Participant";
            return (
              <article
                key={message.id}
                className={mine ? "ml-auto max-w-[90%] rounded-2xl bg-emerald-600 p-4 text-white" : "max-w-[90%] rounded-2xl border border-emerald-100 bg-[#fbfffd] p-4"}
              >
                <p className="text-sm leading-6">{message.body}</p>
                <p className={mine ? "mt-2 text-xs text-emerald-50/80" : "mt-2 text-xs text-[#5d706b]"}>
                  {label} · {sender?.role ?? "USER"} · {new Date(message.created_at).toLocaleString()}
                </p>
              </article>
            );
          })
        ) : (
          <p className="rounded-xl border border-dashed border-emerald-200 bg-[#fbfffd] p-4 text-sm text-[#5d706b]">
            No messages yet. Messaging opens after the request is assigned.
          </p>
        )}
      </div>
      <form action={sendJobMessage} className="mt-5 space-y-3">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="job_id" value={jobId} />
        <Textarea
          name="body"
          required
          minLength={1}
          maxLength={2000}
          disabled={!canSend}
          placeholder={canSend ? "Write an update or question..." : "Messages are available after assignment."}
        />
        <Button type="submit" disabled={!canSend}>
          <Send size={16} />
          Send message
        </Button>
      </form>
    </section>
  );
}
