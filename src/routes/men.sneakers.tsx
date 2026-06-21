import { createFileRoute, Link } from "@tanstack/react-router";
import sneakersHero from "@/assets/sneakers-hero.jpg";
import sneaker1 from "@/assets/sneaker-1.jpg";
import sneaker2 from "@/assets/sneaker-2.jpg";
import sneaker3 from "@/assets/sneaker-3.jpg";
import sneaker4 from "@/assets/sneaker-4.jpg";
import sneaker5 from "@/assets/sneaker-5.jpg";
import sneaker6 from "@/assets/sneaker-6.jpg";
import sneaker7 from "@/assets/sneaker-7.jpg";
import sneaker8 from "@/assets/sneaker-8.jpg";
import sneaker9 from "@/assets/sneaker-9.jpg";
import sneaker10 from "@/assets/sneaker-10.jpg";
import sneaker11 from "@/assets/sneaker-11.jpg";
import sneaker12 from "@/assets/sneaker-12.jpg";

export const Route = createFileRoute("/men/sneakers")({
  head: () => ({
    meta: [
      { title: "Men's Sneakers — FashionHero" },
      {
        name: "description",
        content:
          "Curated men's sneakers from independent shops — minimalist leather, knit runners and retro silhouettes. Free 14-day returns.",
      },
      { property: "og:title", content: "Men's Sneakers — FashionHero" },
      {
        property: "og:description",
        content:
          "Curated men's sneakers from independent shops. Free 14-day returns.",
      },
      { property: "og:image", content: sneakersHero },
      { property: "twitter:image", content: sneakersHero },
    ],
  }),
  component: MenSneakers,
});

// Demo data — in production this comes from the catalogue API.
interface Sneaker {
  id: string;
  name: string;
  shop: string;
  category: "Court" | "Runner" | "Retro" | "Knit";
  price: number;
  currency: "PLN";
  image: string;
  colors: string[];
  isNew?: boolean;
}

const sneakers: Sneaker[] = [
  {
    id: "court-01",
    name: "Court Low 01",
    shop: "Maison Lente",
    category: "Court",
    price: 489,
    currency: "PLN",
    image: sneaker1,
    colors: ["#f5f3ee", "#1a1a1a", "#8b6b4a"],
    isNew: true,
  },
  {
    id: "runner-02",
    name: "Trail Runner Noir",
    shop: "Foss Athletic",
    category: "Runner",
    price: 629,
    currency: "PLN",
    image: sneaker2,
    colors: ["#1a1a1a", "#6b6b6b"],
  },
  {
    id: "retro-03",
    name: "Heritage Suede",
    shop: "Atelier Norra",
    category: "Retro",
    price: 549,
    currency: "PLN",
    image: sneaker3,
    colors: ["#b48a5e", "#f5f3ee"],
  },
  {
    id: "knit-04",
    name: "Sock Runner Knit",
    shop: "Studio Foss",
    category: "Knit",
    price: 459,
    currency: "PLN",
    image: sneaker4,
    colors: ["#1f2a44", "#f5f3ee"],
    isNew: true,
  },
  {
    id: "canvas-05",
    name: "Canvas Low Olive",
    shop: "Hemp & Co.",
    category: "Court",
    price: 329,
    currency: "PLN",
    image: sneaker5,
    colors: ["#6b7a3a", "#f5f3ee"],
  },
  {
    id: "runner-06",
    name: "Mesh Trainer Grey",
    shop: "Foss Athletic",
    category: "Runner",
    price: 579,
    currency: "PLN",
    image: sneaker6,
    colors: ["#9a9a9a", "#f5f3ee"],
  },
  {
    id: "court-07",
    name: "High Court Cream",
    shop: "Maison Lente",
    category: "Court",
    price: 689,
    currency: "PLN",
    image: sneaker7,
    colors: ["#f0e8d8", "#b48a5e"],
    isNew: true,
  },
  {
    id: "court-08",
    name: "Court Low Burgundy",
    shop: "Atelier Norra",
    category: "Court",
    price: 519,
    currency: "PLN",
    image: sneaker8,
    colors: ["#6b2330", "#1a1a1a"],
  },
  {
    id: "retro-09",
    name: "Heritage Runner Forest",
    shop: "Studio Foss",
    category: "Retro",
    price: 599,
    currency: "PLN",
    image: sneaker9,
    colors: ["#2a4a36", "#b48a5e"],
  },
  {
    id: "knit-10",
    name: "Cloud Knit Bone",
    shop: "Form Studio",
    category: "Knit",
    price: 489,
    currency: "PLN",
    image: sneaker10,
    colors: ["#f0e8d8", "#d8d4cc"],
    isNew: true,
  },
  {
    id: "retro-11",
    name: "Deck Skate Stone",
    shop: "Atelier Norra",
    category: "Retro",
    price: 419,
    currency: "PLN",
    image: sneaker11,
    colors: ["#8b8175", "#f5f3ee"],
  },
  {
    id: "court-12",
    name: "Tennis Two-Tone",
    shop: "Maison Lente",
    category: "Court",
    price: 549,
    currency: "PLN",
    image: sneaker12,
    colors: ["#f5f3ee", "#1a1a1a"],
  },
];

const categories: Array<Sneaker["category"] | "All"> = [
  "All",
  "Court",
  "Runner",
  "Retro",
  "Knit",
];

function MenSneakers() {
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
            to="/men/sneakers"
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
          <li className="text-foreground">Sneakers</li>
        </ol>
      </nav>

      <main>
        <section className="grid grid-cols-1 gap-0 md:grid-cols-12">
          <div className="order-2 flex flex-col justify-end px-5 pt-8 pb-12 md:order-1 md:col-span-5 md:px-12 md:py-20">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Men · Sneakers
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
              Quiet
              <br />
              <em className="text-accent not-italic">footwork.</em>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Considered silhouettes from independent shops — Italian leather courts,
              technical runners and re-issued retros. Hand-picked, shipped in 48h.
            </p>
          </div>

          <div className="order-1 md:order-2 md:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted md:aspect-auto md:h-[70vh]">
              <img
                src={sneakersHero}
                alt="Man wearing minimalist white leather sneakers with beige trousers"
                width={1280}
                height={1280}
                className="h-full w-full object-cover"
              />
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
            {sneakers.map((s) => {
              const cardInner = (
              <article className="group cursor-pointer">
                <div className="relative aspect-square w-full overflow-hidden bg-muted">
                  {s.isNew && (
                    <span className="absolute top-3 left-3 z-10 bg-background px-2 py-1 text-[10px] tracking-[0.25em] uppercase">
                      New
                    </span>
                  )}
                  <img
                    src={s.image}
                    alt={`${s.name} by ${s.shop}`}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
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
              return s.id === "runner-06" ? (
                <Link key={s.id} to="/men/sneakers/mesh-trainer-grey" className="block">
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
            <Perk title="Independent shops" body="Every pair sold by a small studio you can trust." />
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
