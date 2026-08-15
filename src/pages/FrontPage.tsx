import { useState } from "react";
import { PROJECTS, BADGES, FRONT_FLASHES } from "../data";
import { href } from "../lib/router";
import { Reveal, useRipple } from "../lib/hooks";
import { Burst, ComicStrip, Stamp, TornEdge } from "../components/Bits";
import Mascot from "../components/Mascot";

const INDEX = [
  { label: "The Backstory", page: "B1", to: "/about" },
  { label: "The Skill Tree", page: "B2", to: "/skills" },
  { label: "Front-Page Features", page: "A2", to: "/projects" },
  { label: "Games & Amusements", page: "G1", to: "/games" },
  { label: "The Trophy Room", page: "C1", to: "/achievements" },
  { label: "Classifieds", page: "D1", to: "/contact" },
];

/* a tiny gag stamp that flashes a random newsroom one-liner */
function NewsFlash() {
  const [line, setLine] = useState<string | null>(null);
  return (
    <div className="relative mt-4">
      <button
        type="button"
        className="btn-press alt w-full !py-2.5 !text-[0.68rem]"
        onClick={() => setLine(FRONT_FLASHES[Math.floor(Math.random() * FRONT_FLASHES.length)])}
      >
        📰 Press for Breaking News
      </button>
      {line && (
        <p key={line} className="page-anim mt-3 border-2 border-dashed border-brown bg-cream p-3 font-comic text-[0.92rem] leading-snug text-ink">
          {line}
        </p>
      )}
    </div>
  );
}

export default function FrontPage() {
  const lead = PROJECTS[0];
  const [second, third] = [PROJECTS[1], PROJECTS[2]];
  const rippleA = useRipple<HTMLAnchorElement>();
  const rippleB = useRipple<HTMLAnchorElement>();

  return (
    <div>
      {/* ======= LEAD STORY ======= */}
      <section className="relative overflow-hidden">
        <div className="halftone pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 lg:block" aria-hidden="true" />

        {/* floating doodles */}
        <span className="float-slow doodle pointer-events-none absolute left-[6%] top-[8%] hidden text-3xl sm:block" style={{ "--rot": "-8deg" } as React.CSSProperties} aria-hidden="true">💡</span>
        <span className="float-slow doodle pointer-events-none absolute left-[46%] top-[4%] hidden text-2xl md:block" style={{ "--rot": "6deg", animationDelay: "1.2s" } as React.CSSProperties} aria-hidden="true">☕</span>
        <span className="wiggle doodle pointer-events-none absolute left-[2%] top-[62%] hidden text-2xl lg:block" aria-hidden="true">🐛</span>

        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          {/* the lead */}
          <div className="relative">
            <p className="kicker">Special Student Edition · On newsstands now · Chandigarh Bureau</p>
            <h1 className="headline mt-4 text-[clamp(2.9rem,8.5vw,5.4rem)]">
              She Codes.
              <br />
              She Crunches.
              <br />
              <span className="text-pinkdeep">She Ships.</span>
            </h1>
            <p className="deck mt-5 max-w-xl text-lg">
              Full-stack apps, a 50,000-row data exposé, a wiretap on the network itself — and a
              playable game hiding on the Games Page. One student. Every beat.
            </p>
            <p className="byline mt-4 border-y border-ink py-2 text-brown">
              By The Editorial Board (her) · Filed from Chandigarh University · Class of 2028
            </p>

            <div className="cols-2 mt-6 text-[0.95rem]">
              <p className="dropcap mb-4">
                Suhani is a Computer Science Engineering student with an unfortunate habit of
                finishing things — database to pixel, capture engine to dashboard, idea to
                playable game. Her beat is not one field. It is the whole building: full-stack web
                apps shipping over Socket.IO, analytics pipelines interrogating fifty thousand
                rows, machine-learning models calling tomorrow's headlines at 78% accuracy, and a
                packet sniffer that reads the mail on the wire.
              </p>
              <p className="mb-4">
                Eyewitnesses report she has been seen writing SQL window functions at sunrise,
                debugging race conditions by noon, and — in what this paper can only describe as a
                cry for fun — building a small original platformer that now runs, fully playable,
                on the Games Page of this very gazette. She declines to comment. She is shipping.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a ref={rippleA} className="btn-press" href={href("/projects")}>Read the Features ↓</a>
              <a ref={rippleB} className="btn-press alt" href={href("/about")}>
                Continued on Page B1 →
              </a>
            </div>
          </div>

          {/* mascot + index */}
          <div className="relative">
            <span
              className="float-slow absolute -left-3 -top-4 z-10 rotate-[-7deg] border border-ink bg-paper px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-widest text-ink shadow-[3px_3px_0_var(--color-pinkdeep)]"
              style={{ "--rot": "-7deg" } as React.CSSProperties}
            >
              CSE / 2028
              <br />
              Chandigarh
            </span>

            <figure className="comic-panel relative p-3 pb-4">
              <div className="relative">
                <div className="overflow-hidden border-2 border-ink">
                  <Mascot />
                </div>
                <Burst size={112} rot={10} className="absolute -right-6 -top-7">78% ML ACCURACY</Burst>
                <Burst size={92} rot={-12} bg="var(--color-pink)" className="absolute -left-5 bottom-24">50K+ RECORDS</Burst>
              </div>
              <figcaption className="byline mt-3 flex items-center justify-between gap-3 text-brown">
                <span>The Gazette mascot — tap to say hi</span>
                <Stamp>Special Ed.</Stamp>
              </figcaption>
              <NewsFlash />
            </figure>

            <aside className="comic-panel mt-6 p-5" aria-label="Index of inside pages">
              <h2 className="mb-1 border-b-2 border-ink pb-2 text-center font-display text-lg uppercase tracking-wide">
                The Inside Pages
              </h2>
              <p className="mb-3 text-center font-mono text-[0.62rem] uppercase tracking-widest text-brown">
                Turn to any section — every link is a real page
              </p>
              <div className="flex flex-col">
                {INDEX.map((r) => (
                  <a key={r.to} className="index-row" href={href(r.to)}>
                    <span>{r.label}</span>
                    <span className="leader" aria-hidden="true" />
                    <span className="pg">{r.page}</span>
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TornEdge />

      {/* ======= COMIC STRIP ======= */}
      <section className="bg-paper py-14">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <ComicStrip />
          </Reveal>
        </div>
      </section>

      <TornEdge flip />

      {/* ======= MORE IN THIS EDITION ======= */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-4 border-ink pb-4">
            <div>
              <p className="kicker">Front-Page Features</p>
              <h2 className="headline mt-1 text-4xl">More in This Edition</h2>
            </div>
            <a href={href("/projects")} className="hl-link font-mono text-xs font-bold uppercase tracking-widest">
              All features, page A2 →
            </a>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* lead feature */}
            <Reveal as="article" className="comic-panel group relative overflow-hidden p-5">
              <div className="halftone pointer-events-none absolute -right-6 -top-6 h-28 w-28" aria-hidden="true" />
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-brown">{lead.beat}</span>
                <span className="font-comic text-lg text-pinkdeep">{lead.tag}</span>
              </div>
              <div className="overflow-hidden border-2 border-ink">
                <img
                  src={lead.image}
                  alt=""
                  className="block w-full transition-transform duration-500 group-hover:scale-[1.04]"
                  width={640}
                  height={400}
                />
              </div>
              <h3 className="headline mt-4 text-3xl">
                <a href={href(`/projects/${lead.slug}`)} className="hl-link">{lead.title}</a>
              </h3>
              <p className="deck mt-2 text-[0.95rem]">{lead.deck}</p>
              <p className="byline mt-4 border-t-2 border-dashed border-brown pt-2 text-brown">
                {lead.date} · <a href={href(`/projects/${lead.slug}`)} className="underline">Full story, page A2 →</a>
              </p>
            </Reveal>

            {/* two stacked */}
            <div className="flex flex-col gap-8">
              {[second, third].map((p, i) => (
                <Reveal
                  key={p.slug}
                  as="article"
                  delay={i * 120}
                  className="comic-panel group grid flex-1 gap-4 overflow-hidden p-5 sm:grid-cols-[150px_1fr]"
                >
                  <div className="relative h-32 sm:h-full">
                    <div className="h-full overflow-hidden border-2 border-ink">
                      <img
                        src={p.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        width={300}
                        height={220}
                      />
                    </div>
                    <span className="burst-star absolute -right-4 -top-4 !h-16 !w-16 !p-2 !text-[0.55rem]" style={{ "--rot": "10deg" } as React.CSSProperties}>
                      {p.burst}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[0.62rem] uppercase tracking-widest text-brown">{p.beat}</span>
                    <h3 className="headline mt-1 text-2xl leading-tight">
                      <a href={href(`/projects/${p.slug}`)} className="hl-link">{p.title}</a>
                    </h3>
                    <p className="deck mt-1.5 text-[0.85rem]">{p.deck}</p>
                    <p className="byline mt-3 text-brown">
                      {p.date} · <a href={href(`/projects/${p.slug}`)} className="underline">Read →</a>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* bottom rail */}
          <div className="rule-thick mt-12 grid gap-8 pt-8 md:grid-cols-3">
            <Reveal delay={0}>
              <div className="comic-panel relative h-full overflow-hidden p-5">
                <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full halftone-pink" aria-hidden="true" />
                <p className="kicker">Page G1 · Interactive</p>
                <h3 className="headline mt-1 text-2xl">Deadline Dash Is Live</h3>
                <p className="mt-2 text-sm">
                  An original mini-game, written up as a proper article and playable right inside
                  it — ink bottles to jump, stars to catch, a deadline to make. No coins required.
                </p>
                <a href={href("/games")} className="btn-press mt-4 !py-2.5 !text-[0.72rem]">Play the Games Page →</a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="comic-panel h-full p-5">
                <p className="kicker">Page C1 · Society</p>
                <h3 className="headline mt-1 text-2xl">Trophies &amp; Certificates</h3>
                <p className="mt-2 text-sm">
                  {BADGES.length} achievements on the record: a hackathon first place, a bug bounty,
                  IBM certifications, and a language habit that will not quit.
                </p>
                <a href={href("/achievements")} className="btn-press alt mt-4 !py-2.5 !text-[0.72rem]">Visit the Trophy Room →</a>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="comic-panel h-full p-5">
                <p className="kicker">Page D1 · Classifieds</p>
                <h3 className="headline mt-1 text-2xl">Situations Wanted</h3>
                <p className="mt-2 text-sm">
                  Internships, collaborations, and projects worth breaking things for — one rubber
                  duck, lightly used, negotiable. Wire the editor below.
                </p>
                <a href={href("/contact")} className="btn-press alt mt-4 !py-2.5 !text-[0.72rem]">Open the Classifieds →</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
