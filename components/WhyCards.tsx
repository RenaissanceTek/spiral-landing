const cards = [
  {
    title: "You log, it correlates",
    body: "A 30-second daily check-in is all it takes. Spiral runs the statistics so you don't have to maintain a spreadsheet.",
  },
  {
    title: "Insights you can't derive alone",
    body: "Humans are bad at spotting lagged, multi-variable patterns in their own behavior. Algorithms are good at it.",
  },
  {
    title: "Your data is the moat",
    body: "The longer you use Spiral, the more specific its insights become. General health advice is replaced by patterns that actually describe you.",
  },
];

export default function WhyCards() {
  return (
    <section id="why">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Why Spiral</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-colors"
          >
            <h3 className="text-lg font-medium">{c.title}</h3>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
