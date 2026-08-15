import { FACTS, TIMELINE } from "../data";
import { href } from "../lib/router";
import { Reveal } from "../lib/hooks";
import { Folio, SpeechBubble, Stamp } from "../components/Bits";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page B1" right="The Backstory" />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="kicker">The Backstory · Profile</p>
          <h1 className="headline mt-2 text-[clamp(2.4rem,6vw,4rem)]">
            Built Across the Whole Stack
          </h1>
          <p className="deck mt-3 text-lg">
            A profile of the editor, publisher, and sole reporter of this gazette — and why every
            section of the paper has her fingerprints on it.
          </p>
          <p className="byline mt-4 border-y border-ink py-2 text-brown">
            By The Staff · Chandigarh, India · Filed between compile cycles
          </p>

          <Reveal className="mt-6 space-y-4 text-[0.98rem]">
            <p className="dropcap">
              Suhani is a Computer Science Engineering student at Chandigarh University, expected
              to graduate in June 2028, with a documented habit of shipping things end to end —
              from the database schema to the pixel on screen. Her beat isn't one field: she moves
              between full-stack web apps, data pipelines, machine learning experiments, and
              network security research, usually with a real dataset or a real user in mind.
            </p>
            <p>
              She's equally at home writing SQL window functions for a revenue dashboard, wiring up
              Socket.IO for real-time collaboration, capturing live network traffic with a packet
              sniffer she built herself, or — as the Games Page of this paper proves — building a
              small playable game just because it's fun. Outside of coursework she competes on
              LeetCode and HackerRank, contributes to open-source projects, and picks up languages
              for recreation, the way other people collect stamps.
            </p>
            <p>
              The pattern, witnesses say, is always the same: find a system, wonder how it works,
              break it politely, rebuild it better, write it up. This entire website is exhibit A —
              a newspaper for a portfolio, because a plain list of links was never going to survive
              contact with her imagination.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className="headline border-b-4 border-ink pb-2 text-2xl uppercase">Edition History</h2>
            <ol className="mt-5 space-y-0">
              {TIMELINE.map((t, i) => (
                <li key={i} className="relative grid grid-cols-[110px_1fr] gap-4 border-l-[3px] border-ink pb-6 pl-5 last:pb-0">
                  <span className="absolute -left-[9px] top-1.5 h-4 w-4 rotate-45 border-2 border-ink bg-gold" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-pinkdeep">{t.date}</span>
                  <span className="text-sm">{t.event}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <aside>
          <Reveal className="sticky top-40 space-y-8">
            <SpeechBubble cite="— Suhani, mid-debug session, on the record">
              “If it compiles, ships, and scales — I've probably already broken it once to learn
              how it works.”
            </SpeechBubble>

            <div className="comic-panel mt-10 p-5">
              <h2 className="mb-1 flex items-center justify-between border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">
                The Facts <Stamp>Verified</Stamp>
              </h2>
              <ul className="mt-2 font-mono text-[0.78rem]">
                {FACTS.map((f) => (
                  <li key={f.k} className="flex justify-between gap-3 border-b border-dotted border-brown py-2.5">
                    <span className="uppercase tracking-wider text-brown">{f.k}</span>
                    <span className="text-right font-bold">{f.v}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="comic-panel p-5 text-center">
              <p className="font-comic text-xl">WANT THE FULL RESUME?</p>
              <p className="mt-1 text-sm text-brown">It exists. It is mercifully short. The highlights:</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {["CodeMate — 1st place", "CDAC Bug Bounty", "IBM × 2 certified", "OSS contributor"].map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
              <a href={href("/achievements")} className="btn-press alt mt-5 !py-2.5 !text-[0.72rem]">
                The Trophy Room →
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
