import { mistakeIds } from "@/lib/attempts";
import { ALL_QUESTIONS, bankSummary } from "@/lib/bank";
import { NewExamForm } from "./NewExamForm";

// Reads exam history for the "got wrong last time" counts.
export const dynamic = "force-dynamic";

export default async function NewExamPage({ searchParams }: { searchParams: Promise<{ unit?: string; topic?: string | string[] }> }) {
  const { unit, topic } = await searchParams;
  // ?unit=7&topic=u07-t02&topic=u07-t05 preselects several topics.
  const topics = topic === undefined ? undefined : Array.isArray(topic) ? topic : [topic];
  const wrong = await mistakeIds();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold">New exam</h1>
        <p className="text-sm text-muted">Pick what to practise, the paper setup and how many questions.</p>
      </div>
      <NewExamForm
        summary={bankSummary()}
        mistakes={bankSummary(ALL_QUESTIONS.filter((q) => wrong.has(q.id)))}
        initialUnit={unit ? Number(unit) : undefined} initialTopics={topics} />
    </div>
  );
}
