import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/men/espadrilles")({
  head: () => ({
    meta: [
      { title: "Men's Espadrilles — FashionHero" },
      {
        name: "description",
        content:
          "Curated men's espadrilles from independent shops — canvas, suede and leather slip-ons for warmer days. Free 14-day returns.",
      },
      { property: "og:title", content: "Men's Espadrilles — FashionHero" },
      {
        property: "og:description",
        content:
          "Curated men's espadrilles from independent shops. Free 14-day returns.",
      },
    ],
  }),
  component: MenEspadrilles,
});

interface Espadrille {
  id: string;
  name: string;
  shop: string;
  category: "Canvas" | "Suede" | "Leather" | "Linen";
  price: number;
  currency: "PLN";
  colors: string[];
  isNew?: boolean;
}

const espadrilles: Espadrille[] = [
  {
    id: "canvas-01",
    name: "Canvas Espadrille Natural",
    shop: "Maison Lente",
    category: "Canvas",
    price: 249,
    currency: "PLN",
    colors: ["#f5f3ee", "#c4b8a0"],
    isNew: true,
  },
  {
    id: "suede-02",
    name: "Suede Slip-On Navy",
    shop: "Atelier Norra",
    category: "Suede",
    price: 389,
    currency: "PLN",
    colors: ["#1f2a44", "#8b6b4a"],
  },
  {
    id: "leather-03",
    name: "Woven Leather Tan",
    shop: "Studio Foss",
    category: "Leather",
    price: 449,
    currency: "PLN",
    colors: ["#b48a5e", "#f5f3ee"],
    isNew: true,
  },
  {
    id: "linen-04",
    name: "Linen Stripe Ecru",
    shop: "Hemp & Co.",
    category: "Linen",
    price: 219,
    currency: "PLN",
    colors: ["#f0e8d8", "#6b7a3a"],
  },
  {
    id: "canvas-05",
    name: "Canvas Platform Sand",
    shop: "Maison Lente",
    category: "Canvas",
    price: 279,
    currency: "PLN",
    colors: ["#c4b8a0", "#1a1a1a"],
  },
  {
    id: "suede-06",
    name: "Suede Classic Olive",
    shop: "Form Studio",
    category: "Suede",
    price: 359,
    currency: "PLN",
    colors: ["#6b7a3a", "#b48a5e"],
    isNew: true,
  },
];

const categories: Array<Espadrille["category"] | "All"> = [
  "All",
  "Canvas",
  "Suede",
  "Leather",
  "Linen",
];

function MenEspadrilles() {
  const formatPrice = (price: number, currency: string) =>
    new Intl.NumberFormat("pl-PL", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-5 py-5 md:px-12">
        <Link to="/" className="text-base font-medium tracking-[0.2em] uppercase">
          Fashion<span className="text-accent">Hero</span>
        </Link>
        <nav className="hidden gap-8 text-sm tracking-wide uppercase md:flex">
          <Link to="/" className="hover:text-accent">Home</Link>
          <Link
            to="/men/espadrilles"
            activeProps={{ className: "text-accent" }}
            className="hover:text-accent"
          >
            Men
          </Link>
        </nav>
      </header>

      <nav
        aria-label="Breadcrumb"
        className="px-5 pt-6 text-[11px] tracking-[0.2em] text-muted-foreground uppercase md:px-12"
      >
        <ol className="flex items-center gap-2">
          <li><Link to="/" className="hover:text-foreground">Home</Link></li>
          <li aria-hidden>/</li>
          <li>Men</li>
          <li aria-hidden>/</li>
          <li className="text-foreground">Espadrilles</li>
        </ol>
      </nav>

      <main>
        <section className="grid grid-cols-1 gap-0 md:grid-cols-12">
          <div className="order-2 flex flex-col justify-end px-5 pt-8 pb-12 md:order-1 md:col-span-5 md:px-12 md:py-20">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Men · Espadrilles
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
              Easy
              <br />
              <em className="text-accent not-italic">warmth.</em>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Handwoven jute soles, premium uppers and decades of Mediterranean craft.
              From canvas slip-ons to woven leather — the quiet shoe for long, warm days.
            </p>
          </div>

          <div className="order-1 md:order-2 md:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted md:aspect-auto md:h-[70vh]">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f0e8d8] to-[#c4b8a0]">
                <p className="text-sm tracking-[0.3em] text-[#8b6b4a] uppercase">Hero image placeholder</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border px-5 py-10 md:px-12 md:py-14">
          <div className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="h-11 shrink-0 border border-border bg-background px-5 text-xs tracking-[0.2em] uppercase transition-colors hover:border-foreground data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                data-active={cat === "All"}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
            {espadrilles.map((s) => {
              const cardInner = (
                <article className="group cursor-pointer">
                  <div className="relative aspect-square w-full overflow-hidden bg-muted">
                    {s.isNew && (
                      <span className="absolute top-3 left-3 z-10 bg-background px-2 py-1 text-[10px] tracking-[0.25em] uppercase">
                        New
                      </span>
                    )}
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f0e8d8] to-[#d8d4cc]">
                      <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{s.name}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Save ${s.name}`}
                      className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center text-foreground/70 transition-colors hover:text-accent"
                    >
                      <HeartIcon />
                    </button>
                  </div>
                  <div className="mt-4">
                    <p className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                      {s.category} · {s.shop}
                    </p>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <h2 className="font-serif text-lg leading-tight">{s.name}</h2>
                      <p className="text-sm tabular-nums">
                        {formatPrice(s.price, s.currency)}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5">
                      {s.colors.map((c) => (
                        <span
                          key={c}
                          aria-hidden
                          className="h-2.5 w-2.5 rounded-full border border-border"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                      <span className="sr-only">{s.colors.length} colours</span>
                    </div>
                  </div>
                </article>
              );
              return s.id === "canvas-01" ? (
                <Link key={s.id} to="/men/espadrilles/canvas-espadrille-natural" className="block">
                  {cardInner}
                </Link>
              ) : (
                <div key={s.id}>{cardInner}</div>
              );
            })}
          </div>
        </section>

        <section className="border-t border-border bg-secondary px-5 py-12 md:px-12 md:py-16">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 text-center md:grid-cols-3 md:text-left">
            <Perk title="Free 14-day returns" body="Changed your mind? Send it back, on us." />
            <Perk title="48h shipping" body="Across Poland, tracked from shop to door." />
            <Perk title="Independent shops" body="Every pair crafted by a small atelier you can trust." />
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-10 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-xs tracking-wide text-muted-foreground uppercase md:flex-row">
          <p>© 2026 FashionHero</p>
          <Link to="/" className="hover:text-foreground">Back to home</Link>
        </div>
      </footer>
    </div>
  );
}

function Perk({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-serif text-lg">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />
    </svg>
  );
}
