import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";

const searchSchema = z.object({
  source: z.string().optional(),
  sku: z.string().optional(),
  brand: z.string().optional(),
  size: z.string().optional(),
});

export const Route = createFileRoute("/ar-coming-soon")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "AR Virtual Try-On — Coming Soon · FashionHero" },
      {
        name: "description",
        content:
          "Try jeans virtually before you buy. Be the first to know when AR Virtual Try-On launches on FashionHero.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: ArComingSoon,
});

const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email")
  .max(255, "Email too long");

function ArComingSoon() {
  const { source, sku, brand, size } = useSearch({ from: "/ar-coming-soon" });
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const payload = {
      event: "ar_landing_view",
      properties: {
        source: source ?? null,
        sku: sku ?? null,
        brand: brand ?? null,
        size_selected: size ?? null,
        device: window.matchMedia("(max-width: 768px)").matches
          ? "mobile"
          : "desktop",
        ts: Date.now(),
      },
    };
    // Replace with Mixpanel/GA segment in production
    // eslint-disable-next-line no-console
    console.info("[analytics]", payload);
  }, [source, sku, brand, size]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid email");
      return;
    }
    if (!optIn) {
      setError("Please confirm you'd like to be notified.");
      return;
    }
    setLoading(true);
    const payload = {
      event: "ar_intent_submit",
      properties: {
        email: parsed.data,
        source: source ?? null,
        sku: sku ?? null,
        brand: brand ?? null,
        size_selected: size ?? null,
        device:
          typeof window !== "undefined" &&
          window.matchMedia("(max-width: 768px)").matches
            ? "mobile"
            : "desktop",
        ts: Date.now(),
      },
    };
    // eslint-disable-next-line no-console
    console.info("[analytics]", payload);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-5 py-5 md:px-12">
        <Link to="/" className="text-base font-medium tracking-[0.2em] uppercase">
          Fashion<span className="text-accent">Hero</span>
        </Link>
        <Link
          to="/men/pants"
          className="text-xs tracking-[0.25em] text-muted-foreground uppercase hover:text-foreground"
        >
          ← Back to trousers
        </Link>
      </header>

      <main className="mx-auto grid min-h-[calc(100vh-72px)] max-w-6xl grid-cols-1 lg:grid-cols-2">
        <section className="flex flex-col justify-center px-5 py-12 md:px-12 md:py-20">
          <span className="inline-flex w-fit items-center gap-2 border border-border px-3 py-1.5 text-[10px] tracking-[0.3em] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Coming soon · Pilot
          </span>
          <h1 className="mt-6 font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            Try them on
            <br />
            <em className="text-accent not-italic">before you buy.</em>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            AR Virtual Try-On lets you see exactly how a pair of jeans sits on
            your body — fit, length, and silhouette — straight from your phone.
            No more guessing your size. No more returns.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            <HighlightCard>True-to-body fit preview in seconds</HighlightCard>
            <HighlightCard>Cut down on returns — keep what fits</HighlightCard>
            <HighlightCard>Starting with men's jeans, then expanding</HighlightCard>
          </ul>

          {sku && (
            <div className="mt-8 border border-border bg-secondary p-4 text-sm">
              <p className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                You came from
              </p>
              <p className="mt-2 font-serif text-lg leading-tight">
                {sku === "denim-02" ? "Selvedge Straight Indigo" : sku.replace(/-/g, " ")}
                {size ? (
                  <span className="text-muted-foreground"> · size {size}</span>
                ) : null}
              </p>
            </div>
          )}
        </section>

        <section className="flex flex-col justify-center border-t border-border bg-secondary px-5 py-12 md:px-12 md:py-20 lg:border-t-0 lg:border-l">
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto w-full max-w-md"
            >
              <h2 className="font-serif text-2xl md:text-3xl">
                Be first in line.
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We'll email you the moment AR Try-On goes live. No spam.
              </p>

              <label
                htmlFor="email"
                className="mt-8 block text-[11px] tracking-[0.25em] text-muted-foreground uppercase"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                maxLength={255}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 h-14 w-full border border-border bg-background px-4 text-base outline-none focus:border-foreground"
                aria-invalid={!!error}
                aria-describedby={error ? "email-error" : undefined}
              />

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={optIn}
                  onChange={(e) => setOptIn(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-foreground"
                />
                <span className="text-muted-foreground">
                  Yes, notify me when AR Virtual Try-On is available.
                </span>
              </label>

              {error && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-4 text-sm text-destructive"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 h-14 w-full bg-primary px-6 text-xs tracking-[0.3em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Submitting…" : "Notify me"}
              </button>

              <p className="mt-4 text-[11px] text-muted-foreground">
                By submitting you agree to receive a one-off launch email.
              </p>
            </form>
          ) : (
            <div className="mx-auto w-full max-w-md text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-accent"
                >
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
              </div>
              <h2 className="mt-6 font-serif text-3xl">Thanks — you're in.</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                We'll let you know the moment AR Try-On is ready. In the
                meantime, keep browsing.
              </p>
              <Link
                to="/men/pants"
                className="mt-8 inline-flex h-12 items-center justify-center border border-border bg-background px-6 text-xs tracking-[0.3em] uppercase hover:border-foreground"
              >
                Back to trousers
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function HighlightCard({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 border border-foreground/15 bg-background p-4 text-sm">
      <span
        aria-hidden
        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-medium text-accent-foreground"
      >
        ✓
      </span>
      <span className="leading-snug text-foreground">{children}</span>
    </li>
  );
}
