export default function Hero() {
  return (
    <section className="pt-8 md:pt-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 mb-6">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span>Spiral — private beta</span>
      </div>
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
        Find the patterns you can&apos;t see yourself.
      </h1>
      <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/70 leading-relaxed">
        Spiral is a daily check-in app that uses AI to find hidden correlations
        in your own data — mood, sleep, alcohol, exercise, coffee, phone usage,
        and anything else you choose to track.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#waitlist"
          className="inline-flex items-center rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
        >
          Join the waitlist
        </a>
        <a
          href="#why"
          className="inline-flex items-center rounded-lg border border-white/10 px-5 py-3 text-sm font-medium text-white/80 hover:border-white/30 transition-colors"
        >
          How it works
        </a>
      </div>
    </section>
  );
}
