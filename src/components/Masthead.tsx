import { useState } from "react";
import { NAV, TICKER } from "../data";
import { href } from "../lib/router";
import { useTypewriter } from "../lib/hooks";

export default function Masthead({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const today = new Date()
    .toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    .toUpperCase();
  const typed = useTypewriter(today, 45);

  const tickerHalf = (key: string) => (
    <span key={key} className="inline-flex items-center gap-10 pr-10">
      {TICKER.map((t, i) => (
        <span key={i} className="inline-flex items-center gap-10">
          <span className="star" aria-hidden="true">★</span> {t}
        </span>
      ))}
    </span>
  );

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper">
      {/* utility bar */}
      <div className="border-b border-ink bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-brown">
          <span className="tw-caret min-w-0 truncate">{typed}</span>
          <span className="hidden md:inline">Vol. II · Multi-Beat Edition</span>
          <span className="hidden sm:inline">Forecast: scattered bugs, heavy shipping</span>
          <span>Price: ₹0 (curiosity accepted)</span>
        </div>
      </div>

      {/* nameplate */}
      <div className="nameplate-frame mx-auto max-w-6xl px-5 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <span className="hidden font-mono text-[0.62rem] uppercase leading-tight tracking-wider text-brown sm:block">
            Vol. II — No. 42
            <br />
            Est. 2025
          </span>
          <a
            href={href("/")}
            className="nameplate block text-center text-[clamp(2rem,6vw,3.6rem)] uppercase no-underline"
          >
            The <span className="text-pinkdeep">Suhani</span> Times
          </a>
          <span className="hidden text-right font-mono text-[0.62rem] uppercase leading-tight tracking-wider text-brown sm:block">
            Software · Data
            <br />
            Security · Games
          </span>
        </div>
        <p className="mt-1 hidden text-center font-body text-[0.78rem] italic text-brown sm:block">
          “All the code that's fit to ship” — Chandigarh's finest one-person newsroom
        </p>
      </div>

      {/* nav */}
      <div className="border-t border-ink bg-paper">
        <div className="mx-auto flex max-w-6xl items-center px-5">
          <button
            className="my-1.5 border-2 border-ink px-3 py-1.5 font-mono text-[0.72rem] font-bold uppercase tracking-wider md:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕ Close" : "☰ Sections"}
          </button>
          <nav
            className={`${
              open ? "absolute left-0 right-0 top-full z-50 flex flex-col border-b-[3px] border-ink bg-paper shadow-[0_12px_0_rgba(50,35,26,0.15)]" : "hidden"
            } md:static md:flex md:flex-row md:items-stretch md:border-0 md:bg-transparent md:shadow-none`}
            aria-label="Newspaper sections"
          >
            {NAV.map((n) => {
              const active = path === n.path || (n.path.startsWith("/projects") && path.startsWith("/projects"));
              return (
                <a
                  key={n.path}
                  href={href(n.path)}
                  className={`navlink ${active ? "active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ticker */}
      <div className="ticker-wrap border-t-[3px] border-ink" aria-hidden="true">
        <div className="ticker-track" style={{ gap: 0 }}>
          {tickerHalf("a")}
          {tickerHalf("b")}
        </div>
      </div>
    </header>
  );
}
