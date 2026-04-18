const steps = [
  {
    n: "01",
    title: "Pick what to track",
    body: "Choose from mood, sleep, alcohol, exercise, coffee, phone usage, or define your own variables.",
  },
  {
    n: "02",
    title: "Daily 30-second check-in",
    body: "A short prompt every day. No novel-writing, no guilt trip. Consistency beats depth.",
  },
  {
    n: "03",
    title: "Weekly insight report",
    body: "Once enough data has accumulated, Spiral surfaces the correlations that actually describe your life.",
  },
];

export default function HowItWorks() {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">How it works</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s) => (
          <li
            key={s.n}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
          >
            <div className="text-accent text-sm font-mono">{s.n}</div>
            <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
