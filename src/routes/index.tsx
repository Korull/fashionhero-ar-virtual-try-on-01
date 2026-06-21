import { createFileRoute, Link } from "@tanstack/react-router";
import heroFashion from "@/assets/hero-fashion.jpg";
import heroStill from "@/assets/hero-still.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FashionHero — Editorial Fashion Marketplace" },
      {
        name: "description",
        content:
          "Discover curated fashion from 4,200 independent shops. Free 14-day returns, shipped across Poland.",
      },
      { property: "og:title", content: "FashionHero — Editorial Fashion Marketplace" },
      {
        property: "og:description",
        content:
          "Discover curated fashion from 4,200 independent shops. Free 14-day returns.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between px-5 py-5 md:px-12">
        <a href="/" className="text-base font-medium tracking-[0.2em] uppercase">
          Fashion<span className="text-accent">Hero</span>
        </a>
        <nav className="hidden gap-8 text-sm tracking-wide uppercase md:flex">
          <a href="#women" className="transition-colors hover:text-accent">Women</a>
          <Link to="/men/sneakers" className="transition-colors hover:text-accent">Men</Link>
          <a href="#new" className="transition-colors hover:text-accent">New In</a>
          <a href="#sale" className="transition-colors hover:text-accent">Sale</a>
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <button aria-label="Search" className="hidden h-11 w-11 items-center justify-center md:flex">
            <SearchIcon />
          </button>
          <button aria-label="Account" className="hidden h-11 w-11 items-center justify-center md:flex">
            <UserIcon />
          </button>
          <button aria-label="Bag" className="relative flex h-11 w-11 items-center justify-center">
            <BagIcon />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-accent" />
          </button>
          <button aria-label="Menu" className="flex h-11 w-11 items-center justify-center md:hidden">
            <MenuIcon />
          </button>
        </div>
      </header>

      <main>
        <section className="relative grid grid-cols-1 gap-0 md:grid-cols-12">
          <div className="order-2 flex flex-col justify-between px-5 pt-8 pb-12 md:order-1 md:col-span-5 md:px-12 md:py-20 lg:col-span-4">
            <div>
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
                Autumn / Winter 26 · Edition 04
              </p>
              <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
                Quiet
                <br />
                Tailoring,
                <br />
                <em className="text-accent not-italic">loud</em> stories.
              </h1>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
                4,200 independent shops. One editorial feed. Discover pieces hand-picked
                by stylists, shipped across Poland with 14 days of free returns.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#shop"
                  className="inline-flex h-12 items-center justify-center bg-primary px-8 text-sm tracking-[0.15em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
                >
                  Shop the edit
                </a>
                <a
                  href="#lookbook"
                  className="inline-flex h-12 items-center justify-center border border-border px-8 text-sm tracking-[0.15em] uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  View lookbook
                </a>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 border-t border-border pt-8 md:mt-0">
              <Stat label="Buyers" value="2.4M" />
              <Stat label="Shops" value="4,200" />
              <Stat label="Free returns" value="14 days" />
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-7 lg:col-span-8">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted md:aspect-auto md:h-[calc(100vh-5rem)]">
              <img
                src={heroFashion}
                alt="Model in oversized beige trench coat and wide-leg trousers"
                width={1280}
                height={1600}
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute right-5 bottom-5 max-w-[14rem] bg-background/85 p-4 backdrop-blur-sm md:right-8 md:bottom-8">
                <p className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                  Featured Shop
                </p>
                <p className="mt-1 font-serif text-lg">Maison Lente</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Trench Coat · Wide Trouser
                </p>
              </figcaption>
            </div>
          </div>
        </section>

        <section
          id="shop"
          className="border-t border-border px-5 py-16 md:px-12 md:py-24"
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
                The Edit
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight md:text-4xl">
                Three pieces, one story.
              </h2>
            </div>
            <a
              href="#all"
              className="hidden text-sm tracking-[0.15em] uppercase md:inline-block hover:text-accent"
            >
              View all →
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <ProductCard
              image={heroFashion}
              category="Outerwear"
              name="Oversized Trench"
              shop="Maison Lente"
            />
            <ProductCard
              image={heroStill}
              category="Accessories"
              name="Structured Leather Tote"
              shop="Atelier Norra"
            />
            <ProductCard
              image={heroFashion}
              category="Knitwear"
              name="Wool Roll-Neck"
              shop="Studio Foss"
            />
          </div>
        </section>

        <section className="border-t border-border bg-secondary px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              For Independent Shops
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">
              Sell where the stylists shop.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Join 4,200 independent fashion shops reaching 2.4 million buyers
              every month. No setup fees. One simple commission.
            </p>
            <a
              href="#seller"
              className="mt-8 inline-flex h-12 items-center justify-center bg-primary px-8 text-sm tracking-[0.15em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              Open your shop
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-10 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-xs tracking-wide text-muted-foreground uppercase md:flex-row">
          <p>© 2026 FashionHero</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Help</a>
            <a href="#" className="hover:text-foreground">Returns</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-serif text-xl md:text-2xl">{value}</p>
      <p className="mt-1 text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
        {label}
      </p>
    </div>
  );
}

interface ProductCardProps {
  image: string;
  category: string;
  name: string;
  shop: string;
}

function ProductCard({ image, category, name, shop }: ProductCardProps) {
  return (
    <article className="group cursor-pointer">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
            {category}
          </p>
          <h3 className="mt-1 font-serif text-lg">{name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{shop}</p>
        </div>
        <button
          aria-label={`Save ${name}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center transition-colors hover:text-accent"
        >
          <HeartIcon />
        </button>
      </div>
    </article>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 7h14l-1 13H6L5 7z" /><path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 7h16M4 17h16" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />
    </svg>
  );
}
