import { createFileRoute, Link } from "@tanstack/react-router";
import pantsHero from "@/assets/pants-hero.jpg";
import pants1 from "@/assets/pants-1.jpg";
import pants2 from "@/assets/pants-2.jpg";
import pants3 from "@/assets/pants-3.jpg";
import pants4 from "@/assets/pants-4.jpg";
import pants5 from "@/assets/pants-5.jpg";
import pants6 from "@/assets/pants-6.jpg";
import pants7 from "@/assets/pants-7.jpg";
import pants8 from "@/assets/pants-8.jpg";

export const Route = createFileRoute("/men/pants")({
  head: () => ({
    meta: [
      { title: "Men's Trousers — FashionHero" },
      {
        name: "description",
        content:
          "Curated men's trousers from independent shops — wide-leg wool, raw denim, linen and tailored chinos. Free 14-day returns.",
      },
      { property: "og:title", content: "Men's Trousers — FashionHero" },
      {
        property: "og:description",
        content:
          "Curated men's trousers from independent shops. Free 14-day returns.",
      },
      { property: "og:image", content: pantsHero },
      { property: "twitter:image", content: pantsHero },
    ],
  }),
  component: MenPants,
});

interface Pant {
  id: string;
  name: string;
  shop: string;
  category: "Tailored" | "Denim" | "Casual" | "Utility";
  price: number;
  currency: "PLN";
  image: string;
  colors: string[];
  isNew?: boolean;
}

const pants: Pant[] = [
  {
    id: "tailored-01",
    name: "Pleated Wool Wide-Leg",
    shop: "Maison Lente",
    category: "Tailored",
    price: 749,
    currency: "PLN",
    image: pants1,
    colors: ["#3a3a3e", "#1a1a1a"],
    isNew: true,
  },
  {
    id: "denim-02",
    name: "Selvedge Straight Indigo",
    shop: "Atelier Norra",
    category: "Denim",
    price: 589,
    currency: "PLN",
    image: pants2,
    colors: ["#1f3a5f"],
  },
  {
    id: "casual-03",
    name: "Linen Drawstring Cream",
    shop: "Hemp & Co.",
    category: "Casual",
    price: 369,
    currency: "PLN",
    image: pants3,
    colors: ["#efe7d7", "#cdbfa3"],
  },
  {
    id: "tailored-04",
    name: "Wool Tapered Noir",
    shop: "Studio Foss",
    category: "Tailored",
    price: 659,
    currency: "PLN",
    image: pants4,
    colors: ["#1a1a1a"],
  },
  {
    id: "utility-05",
    name: "Cargo Pant Olive",
    shop: "Foss Athletic",
    category: "Utility",
    price: 489,
    currency: "PLN",
    image: pants5,
    colors: ["#5e6a3a", "#1a1a1a"],
    isNew: true,
  },
  {
    id: "casual-06",
    name: "Corduroy Straight Tobacco",
    shop: "Atelier Norra",
    category: "Casual",
    price: 449,
    currency: "PLN",
    image: pants6,
    colors: ["#7a4a2a", "#3a3a3e"],
  },
  {
    id: "tailored-07",
    name: "Tapered Chino Stone",
    shop: "Form Studio",
    category: "Tailored",
    price: 339,
    currency: "PLN",
    image: pants7,
    colors: ["#c9b18a", "#1a1a1a"],
  },
  {
    id: "utility-08",
    name: "Tech Nylon Drawstring",
    shop: "Studio Foss",
    category: "Utility",
    price: 419,
    currency: "PLN",
    image: pants8,
    colors: ["#1a1a1a"],
  },
];

const categories: Array<Pant["category"] | "All"> = [
  "All",
  "Tailored",
  "Denim",
  "Casual",
  "Utility",
];

function MenPants() {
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
            Sneakers
          </Link>
          <Link
            to="/men/pants"
            activeProps={{ className: "text-accent" }}
            className="hover:text-accent"
          >
            Trousers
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
          <li className="text-foreground">Trousers</li>
        </ol>
      </nav>

      <main>
        <section className="grid grid-cols-1 gap-0 md:grid-cols-12">
          <div className="order-2 flex flex-col justify-end px-5 pt-8 pb-12 md:order-1 md:col-span-5 md:px-12 md:py-20">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Men · Trousers
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
              The long
              <br />
              <em className="text-accent not-italic">line.</em>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Trousers cut with intent — pleated wool, raw denim, soft linen and
              quiet tailoring from independent shops across Europe.
            </p>
          </div>

          <div className="order-1 md:order-2 md:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted md:aspect-auto md:h-[70vh]">
              <img
                src={pantsHero}
                alt="Man in cream knit and warm taupe wide-leg wool trousers"
                width={1280}
                height={1600}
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
            {pants.map((p) => {
              const cardInner = (
              <article className="group cursor-pointer">
                <div className="relative aspect-square w-full overflow-hidden bg-muted">
                  {p.isNew && (
                    <span className="absolute top-3 left-3 z-10 bg-background px-2 py-1 text-[10px] tracking-[0.25em] uppercase">
                      New
                    </span>
                  )}
                  <img
                    src={p.image}
                    alt={`${p.name} by ${p.shop}`}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    aria-label={`Save ${p.name}`}
                    className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center text-foreground/70 transition-colors hover:text-accent"
                  >
                    <HeartIcon />
                  </button>
                </div>
                <div className="mt-4">
                  <p className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                    {p.category} · {p.shop}
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-lg leading-tight">{p.name}</h2>
                    <p className="text-sm tabular-nums">
                      {formatPrice(p.price, p.currency)}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    {p.colors.map((c) => (
                      <span
                        key={c}
                        aria-hidden
                        className="h-2.5 w-2.5 rounded-full border border-border"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                    <span className="sr-only">{p.colors.length} colours</span>
                  </div>
                </div>
              </article>
              );
              return p.id === "denim-02" ? (
                <Link key={p.id} to="/men/pants/selvedge-straight-indigo" className="block">
                  {cardInner}
                </Link>
              ) : (
                <div key={p.id}>{cardInner}</div>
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
