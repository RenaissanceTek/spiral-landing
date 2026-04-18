const insights = [
  {
    headline: "Anxious mornings correlate 3x with drinks the night before.",
    detail: "Illustrative example. Real insights are computed from your own logs.",
  },
  {
    headline: "Sleep drops 40 min when phone charges in bedroom.",
    detail: "Illustrative example. Real insights are computed from your own logs.",
  },
  {
    headline: "Mood tracks strongly with days above 8,000 steps.",
    detail: "Illustrative example. Real insights are computed from your own logs.",
  },
];

export default function ExampleInsights() {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Example insights</h2>
      <p className="mt-3 text-white/60 max-w-2xl">
        These are illustrative, not real users. Spiral generates insights from the data
        you log — nothing here is a claim about anyone&apos;s actual results.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {insights.map((i) => (
          <div
            key={i.headline}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
          >
            <div className="text-[10px] uppercase tracking-widest text-accent/80 font-medium">
              Example insight
            </div>
            <p className="mt-3 text-base font-medium leading-snug">{i.headline}</p>
            <p className="mt-4 text-xs text-white/50">{i.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
