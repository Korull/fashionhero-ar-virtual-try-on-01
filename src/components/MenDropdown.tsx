import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

export function MenDropdown() {
  const [open, setOpen] = useState(false);
  const router = useRouterState();
  const isMenRoute = router.location.pathname.startsWith("/men");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center text-sm tracking-wide uppercase transition-colors hover:text-accent ${
          isMenRoute ? "text-accent" : ""
        }`}
      >
        Men
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`ml-1 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute top-full left-0 z-50 mt-2 min-w-[12rem] border border-border bg-background shadow-sm"
        >
          <Link
            to="/men/pants"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm tracking-wide uppercase transition-colors hover:bg-muted hover:text-accent"
          >
            Pants
          </Link>
          <Link
            to="/men/sneakers"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm tracking-wide uppercase transition-colors hover:bg-muted hover:text-accent"
          >
            Sneakers
          </Link>
        </div>
      )}
    </div>
  );
}
