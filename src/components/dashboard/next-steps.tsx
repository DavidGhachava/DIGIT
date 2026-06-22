import { CheckCircle2, MessageCircle, UserRoundSearch } from "lucide-react";

const steps = [
  {
    title: "Manager review",
    body: "A manager checks the request, category, urgency, and whether it needs remote or offline work.",
    icon: UserRoundSearch,
  },
  {
    title: "Worker assignment",
    body: "The manager assigns a verified worker who fits the problem, like frontend, backend, repair, or design.",
    icon: CheckCircle2,
  },
  {
    title: "Direct communication",
    body: "After assignment, the user and worker can message each other inside the job.",
    icon: MessageCircle,
  },
];

export function NextSteps() {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[#14211f]">What happens next</h2>
      <div className="mt-5 grid gap-4">
        {steps.map((step, index) => (
          <div key={step.title} className="flex gap-3">
            <div className={index === 0 ? "grid size-9 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-700" : index === 1 ? "grid size-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-700" : "grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700"}>
              <step.icon size={18} />
            </div>
            <div>
              <p className="font-medium text-[#14211f]">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-[#5d706b]">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
