import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { trackAddToBag } from "@/lib/track-add-to-bag";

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
  id: "canvas-01",
  name: "Canvas Espadrille Natural",
  shop: "Maison Lente",
  category: "Canvas",
  price: 249,
  currency: "PLN",
  colors: [
    { name: "Natural", hex: "#f5f3ee" },
    { name: "Sand", hex: "#c4b8a0" },
  ],
  sizes: ["40", "41", "42", "43", "44", "45"],
  description:
    "A classic canvas espadrille with a handwoven jute sole. Unlined for breathability, with a padded leather insole that moulds to your foot over time.",
  details: [
    "100% organic cotton canvas upper",
    "Hand-braided jute sole",
    "Padded vegetable-tanned leather insole",
    "Vulcanised rubber outsole for grip",
    "Made in Spain",
  ],
};

export const Route = createFileRoute(
  "/men/espadrilles_/canvas-espadrille-natural",
)({
  head: () => ({
    meta: [
      { title: "Canvas Espadrille Natural by Maison Lente — FashionHero" },
      {
        name: "description",
        content:
          "Canvas Espadrille Natural by Maison Lente — organic cotton, handwoven jute sole. Free 14-day returns, 48h shipping.",
      },
      {
        property: "og:title",
        content: "Canvas Espadrille Natural — FashionHero",
      },
      {
        property: "og:description",
        content:
          "Organic cotton canvas, hand-braided jute. Hand-picked by FashionHero.",
      },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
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
        <Link
          to="/"
          className="text-base font-medium tracking-[0.2em] uppercase"
        >
          Fashion<span className="text-accent">Hero</span>
        </Link>
        <nav className="hidden gap-8 text-sm tracking-wide uppercase md:flex">
          <Link to="/" className="hover:text-accent">
            Home
          </Link>
          <Link to="/men/espadrilles" className="hover:text-accent">
            Men
          </Link>
        </nav>
      </header>

      <nav
        aria-label="Breadcrumb"
        className="px-5 pt-6 text-[11px] tracking-[0.2em] text-muted-foreground uppercase md:px-12"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/men/espadrilles" className="hover:text-foreground">
              Men
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/men/espadrilles" className="hover:text-foreground">
              Espadrilles
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{product.name}</li>
        </ol>
      </nav>

      <main className="px-5 pt-8 pb-16 md:px-12 md:pt-12">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery placeholder */}
          <div className="lg:col-span-7">
            <div className="relative aspect-square w-full overflow-hidden bg-muted">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f0e8d8] to-[#c4b8a0]">
                <p className="text-sm tracking-[0.3em] text-[#8b6b4a] uppercase">
                  Product image placeholder
                </p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden bg-muted"
                >
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f0e8d8] to-[#d8d4cc]">
                    <p className="text-[8px] tracking-[0.2em] text-muted-foreground uppercase">
                      Detail {i}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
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

            {/* Colour */}
            <fieldset className="mt-8">
              <legend className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                Colour — <span className="text-foreground">{color}</span>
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

            {/* Size */}
            <fieldset className="mt-8">
              <div className="flex items-baseline justify-between">
                <legend className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                  Size (EU)
                </legend>
                <button
                  type="button"
                  className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
                >
                  Size guide
                </button>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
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

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                disabled={!size}
                onClick={() =>
                  trackAddToBag({
                    sku: product.id,
                    productName: product.name,
                    brand: product.shop,
                    category: "mens-espadrilles",
                    price: product.price,
                    sizeSelected: size,
                    color,
                  })
                }
                className="h-14 bg-primary px-6 text-xs tracking-[0.3em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {size ? "Add to bag" : "Select a size"}
              </button>
              <button
                type="button"
                className="h-14 border border-border px-6 text-xs tracking-[0.3em] uppercase transition-colors hover:border-foreground"
              >
                Save to wishlist
              </button>
            </div>

            {/* Details */}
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

            {/* Shop block */}
            <div className="mt-8 border border-border p-5">
              <p className="text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                Sold by
              </p>
              <p className="mt-2 font-serif text-xl">{product.shop}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Independent fashion house · Ships from Barcelona in 48h.
              </p>
            </div>
          </div>
        </section>

        {/* Lifestyle */}
        <section className="mt-20 grid grid-cols-1 gap-0 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted md:aspect-[5/6]">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f0e8d8] to-[#c4b8a0]">
                <p className="text-sm tracking-[0.3em] text-[#8b6b4a] uppercase">
                  Lifestyle image placeholder
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center px-1 pt-8 md:col-span-5 md:px-12 md:pt-0">
            <p className="text-[11px] tracking-[0.3em] text-muted-foreground uppercase">
              Worn with
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              Made for
              <br />
              <em className="text-accent not-italic">slow days.</em>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Pair with linen trousers and an open-collar shirt. The Canvas
              Espadrille sits flat and breathes easy — designed for cobblestones,
              terraces and the golden hour.
            </p>
          </div>
        </section>

        {/* Perks */}
        <section className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-3 md:gap-12">
          <Perk title="Free 14-day returns" body="No questions, no fees." />
          <Perk
            title="48h shipping"
            body="Tracked from Maison Lente in Barcelona."
          />
          <Perk
            title="Hand-picked"
            body="Reviewed by the FashionHero buying team."
          />
        </section>
      </main>

      <footer className="border-t border-border px-5 py-10 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-xs tracking-wide text-muted-foreground uppercase md:flex-row">
          <p>© 2026 FashionHero</p>
          <Link to="/men/espadrilles" className="hover:text-foreground">
            ← Back to espadrilles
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
