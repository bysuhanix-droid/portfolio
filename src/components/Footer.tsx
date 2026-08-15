import { NAV } from "../data";
import { href } from "../lib/router";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="font-comic text-2xl tracking-wide text-gold">— 30 —</p>
          <p className="max-w-md font-body text-sm italic text-beige">
            The traditional end mark of the newsroom. Every story in this gazette is true,
            shipped, and on the record. This one continues tomorrow.
          </p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-[0.68rem] uppercase tracking-widest" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.path} href={href(n.path)} className="text-beige transition-colors hover:text-gold">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-brown pt-5 font-mono text-[0.62rem] uppercase tracking-widest text-beige/70">
          <span>© {new Date().getFullYear()} The Suhani Times · Printed nightly on recycled pixels</span>
          <span>Set in Anton, Bangers, Bitter &amp; Space Mono</span>
        </div>
      </div>
    </footer>
  );
}
