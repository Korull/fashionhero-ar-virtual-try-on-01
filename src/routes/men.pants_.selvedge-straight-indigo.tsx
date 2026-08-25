import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { trackAddToBag } from "@/lib/track-add-to-bag";

import pants2 from "@/assets/pants-2.jpg";
import detail1 from "@/assets/pants-2-detail-1.jpg";
import detail2 from "@/assets/pants-2-detail-2.jpg";
import detail3 from "@/assets/pants-2-detail-3.jpg";
import lifestyle from "@/assets/pants-2-lifestyle.jpg";

interface ProductColor {
  name: string;
  hex: string;
}

interface Product {
  id: string;
  name: string;
  shop: string;
  category: string;
  price: number;
  currency: string;
  colors: ProductColor[];
  sizes: string[];
  description: string;
  details: string[];
}

const product: Product = {
  id: "denim-02",
  name: "Selvedge Straight Indigo",
  shop: "Atelier Norra",
  category: "Denim",
  price: 589,
  currency: "PLN",
  colors: [
    { name: "Raw Indigo", hex: "#1f3a5f" },
    { name: "Mid Wash", hex: "#4a6a8a" },
  ],
  sizes: ["28", "30", "32", "34", "36", "38"],
  description:
    "A clean straight leg cut from 13.5oz raw selvedge denim, woven on shuttle looms in Okayama. Sits at the natural waist, breaks softly over the shoe — meant to wear in and never out.",
  details: [
    "13.5oz raw selvedge denim",
    "Shuttle-loomed in Okayama, Japan",
    "Button fly, copper rivets",
    "Leather patch waistband",
    "Tonal chain-stitched hem",
    "Constructed in Italy",
  ],
};

const gallery = [
  { src: pants2, alt: "Selvedge Straight Indigo — primary product shot" },
  { src: detail1, alt: "Back view showing leather patch and pocket stitching" },
  { src: detail2, alt: "Macro detail of raw selvedge denim weave" },
  { src: detail3, alt: "Close-up of button fly and copper rivets" },
];

export const Route = createFileRoute("/men/pants_/selvedge-straight-indigo")({
  head: () => ({
    meta: [
      { title: "Selvedge Straight Indigo by Atelier Norra — FashionHero" },
      {
        name: "description",
        content:
          "Selvedge Straight Indigo by Atelier Norra — 13.5oz raw selvedge denim, shuttle-loomed in Okayama. Free 14-day returns, 48h shipping.",
      },
      { property: "og:title", content: "Selvedge Straight Indigo — FashionHero" },
      {
        property: "og:description",
        content:
          "13.5oz raw selvedge denim, Italian construction. Hand-picked by FashionHero.",
      },
      { property: "og:image", content: pants2 },
      { property: "twitter:image", content: pants2 },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(product.colors[0].name);

  const formattedPrice = new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-5 py-5 md:px-12">
        <Link to="/" className="text-base font-medium tracking-[0.2em] uppercase">
          Fashion<span className="text-accent">Hero</span>
        </Link>
        <nav className="hidden gap-8 text-sm tracking-wide uppercase md:flex">
          <Link to="/" className="hover:text-accent">Home</Link>
          <Link to="/men/sneakers" className="hover:text-accent">Sneakers</Link>
          <Link to="/men/pants" className="hover:text-accent">Trousers</Link>
        </nav>
      </header>

      <nav
        aria-label="Breadcrumb"
        className="px-5 pt-6 text-[11px] tracking-[0.2em] text-muted-foreground uppercase md:px-12"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link to="/" className="hover:text-foreground">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link to="/men/pants" className="hover:text-foreground">Men</Link></li>
          <li aria-hidden>/</li>
          <li><Link to="/men/pants" className="hover:text-foreground">Trousers</Link></li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{product.name}</li>
        </ol>
      </nav>

      <main className="px-5 pt-8 pb-16 md:px-12 md:pt-12">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="relative aspect-square w-full overflow-hidden bg-muted">
              <img
                src={gallery[active].src}
                alt={gallery[active].alt}
                width={1280}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={active === i}
                  className="relative aspect-square overflow-hidden bg-muted outline-offset-2 transition-opacity hover:opacity-80 aria-[current=true]:ring-1 aria-[current=true]:ring-foreground"
                >
                  <img
                    src={g.src}
                    alt=""
                    loading="lazy"
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-8 lg:self-start">
            <p className="text-[11px] tracking-[0.3em] text-muted-foreground uppercase">
              {product.category} · {product.shop}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-2xl tabular-nums">{formattedPrice}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Incl. VAT · Free 14-day returns
            </p>

            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <fieldset className="mt-8">
              <legend className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                Wash — <span className="text-foreground">{color}</span>
              </legend>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    className="h-9 w-9 rounded-full border border-border ring-offset-2 transition-shadow aria-pressed:ring-1 aria-pressed:ring-foreground"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <div className="flex items-baseline justify-between">
                <legend className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                  Waist (in)
                </legend>
                <button type="button" className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
                  Size guide
                </button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className="h-12 border border-border text-sm tabular-nums transition-colors hover:border-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={!size}
                onClick={() =>
                  trackAddToBag({
                    sku: product.id,
                    productName: product.name,
                    brand: product.shop,
                    category: "mens-jeans",
                    price: product.price,
                    sizeSelected: size,
                    color,
                  })
                }
                className="h-14 flex-1 bg-primary px-6 text-xs tracking-[0.3em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {size ? "Add to bag" : "Select a size"}
              </button>
              <Link
                to="/ar-coming-soon"
                search={{
                  source: "pdp",
                  sku: product.id,
                  brand: product.shop,
                  size: size ?? undefined,
                }}
                onClick={() => {
                  const payload = {
                    event: "ar_button_click",
                    properties: {
                      sku: product.id,
                      brand: product.shop,
                      size_selected: size ?? null,
                      device:
                        typeof window !== "undefined" &&
                        window.matchMedia("(max-width: 768px)").matches
                          ? "mobile"
                          : "desktop",
                      source_session_id:
                        typeof window !== "undefined"
                          ? window.sessionStorage.getItem("fh_session_id") ??
                            (() => {
                              const id = `s_${Date.now()}_${Math.random()
                                .toString(36)
                                .slice(2, 8)}`;
                              window.sessionStorage.setItem("fh_session_id", id);
                              return id;
                            })()
                          : null,
                      ts: Date.now(),
                    },
                  };
                  // Replace with Mixpanel/GA segment in production
                  // eslint-disable-next-line no-console
                  console.info("[analytics]", payload);
                }}
                className="group flex h-14 flex-1 items-center justify-center gap-3 border border-foreground bg-background px-5 text-xs tracking-[0.3em] uppercase transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="inline-flex h-6 w-6 items-center justify-center border border-current text-[9px] tracking-[0.15em]"
                  >
                    AR
                  </span>
                  Virtually try on
                </span>
              </Link>
            </div>

            <div className="mt-10 border-t border-border pt-6">
              <h2 className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                Details
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-px w-3 bg-border" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border border-border p-5">
              <p className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                Sold by
              </p>
              <p className="mt-2 font-serif text-xl">{product.shop}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Independent denim studio · Ships from Milan in 48h.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20 grid grid-cols-1 gap-0 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted md:aspect-[5/6]">
              <img
                src={lifestyle}
                alt="Man on stone steps in Selvedge Straight Indigo and cream knit"
                loading="lazy"
                width={1280}
                height={1600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center px-1 pt-8 md:col-span-5 md:px-12 md:pt-0">
            <p className="text-[11px] tracking-[0.3em] text-muted-foreground uppercase">
              Worn with
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              Wears
              <br />
              <em className="text-accent not-italic">into you.</em>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Pair with a heavy cream knit and brown loafers. Raw denim creases
              and fades to your stride — give it six months and it's yours alone.
            </p>
          </div>
        </section>

        <section className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-3 md:gap-12">
          <Perk title="Free 14-day returns" body="No questions, no fees." />
          <Perk title="48h shipping" body="Tracked from Atelier Norra in Milan." />
          <Perk title="Hand-picked" body="Reviewed by the FashionHero buying team." />
        </section>
      </main>

      <footer className="border-t border-border px-5 py-10 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-xs tracking-wide text-muted-foreground uppercase md:flex-row">
          <p>© 2026 FashionHero</p>
          <Link to="/men/pants" className="hover:text-foreground">
            ← Back to trousers
          </Link>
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
