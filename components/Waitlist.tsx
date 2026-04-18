"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (res.ok && data?.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(
          data?.error === "invalid_email" ? "That doesn't look like a valid email." : "Something went wrong. Try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Try again.");
    }
  }

  return (
    <section id="waitlist" className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-12">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Join the waitlist</h2>
      <p className="mt-3 text-white/70 max-w-2xl">
        Spiral is in private beta. Leave your email and we&apos;ll let you in as we
        open up capacity. No spam, one email when it&apos;s your turn.
      </p>

      {status === "success" ? (
        <div className="mt-6 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
          You&apos;re on the list. We&apos;ll email you when your seat opens.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            disabled={status === "submitting"}
            className="flex-1 rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm placeholder:text-white/30 focus:border-accent focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-indigo-500 transition-colors disabled:opacity-50"
          >
            {status === "submitting" ? "Joining..." : "Join waitlist"}
          </button>
        </form>
      )}

      {status === "error" && errorMsg && (
        <p className="mt-3 text-sm text-red-400">{errorMsg}</p>
      )}
    </section>
  );
}
