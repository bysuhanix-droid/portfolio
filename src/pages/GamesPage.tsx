import { useRef, useState } from "react";
import DeadlineDash from "../components/DeadlineDash";
import { HOROSCOPES, IMAGES } from "../data";
import { Reveal } from "../lib/hooks";
import { Burst, Folio, SpeechBubble, Stamp } from "../components/Bits";

/* ---------- Telex Speed Test (reaction game) ---------- */
type Phase = "idle" | "waiting" | "go" | "done" | "foul";
function TelexTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [ms, setMs] = useState(0);
  const [bestMs, setBestMs] = useState<number>(() => {
    try { return Number(localStorage.getItem("suhani-telex-best")) || 0; } catch { return 0; }
  });
  const startRef = useRef(0);
  const timerRef = useRef(0);

  const click = () => {
    if (phase === "idle" || phase === "done" || phase === "foul") {
      setPhase("waiting");
      timerRef.current = window.setTimeout(() => {
        setPhase("go");
        startRef.current = performance.now();
      }, 900 + Math.random() * 2100);
    } else if (phase === "waiting") {
      window.clearTimeout(timerRef.current);
      setPhase("foul");
    } else if (phase === "go") {
      const t = Math.round(performance.now() - startRef.current);
      setMs(t);
      setPhase("done");
      if (!bestMs || t < bestMs) {
        setBestMs(t);
        try { localStorage.setItem("suhani-telex-best", String(t)); } catch { /* noop */ }
      }
    }
  };

  const bg =
    phase === "waiting" ? "bg-pinkdeep text-paper" :
    phase === "go" ? "bg-gold text-ink" :
    phase === "foul" ? "bg-ink text-pink" : "bg-paper text-ink";

  return (
    <div className="comic-panel p-5">
      <h3 className="flex items-center justify-between border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">
        Telex Speed Test <Stamp>Official</Stamp>
      </h3>
      <p className="mt-2 text-sm text-brown">
        How fast are your newsroom reflexes? Wait for gold, then strike.
      </p>
      <button
        type="button"
        onClick={click}
        className={`mt-3 flex h-28 w-full items-center justify-center border-[3px] border-ink font-comic text-2xl tracking-wide transition-colors ${bg}`}
      >
        {phase === "idle" && "CLICK TO READY"}
        {phase === "waiting" && "WAIT FOR IT…"}
        {phase === "go" && "SEND NOW!"}
        {phase === "done" && `${ms} MS — FILED!`}
        {phase === "foul" && "JUMPED THE GUN!"}
      </button>
      <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-widest text-brown">
        Best dispatch: {bestMs ? `${bestMs} ms` : "unfiled"}
      </p>
    </div>
  );
}

/* ---------- Dev Scope ---------- */
function DevScope() {
  const [line, setLine] = useState(HOROSCOPES[9]);
  return (
    <div className="comic-panel p-5">
      <h3 className="border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">The Dev Scope ☾</h3>
      <p className="mt-3 min-h-20 font-body text-sm italic">{line}</p>
      <button
        type="button"
        className="btn-press alt mt-3 !py-2 !text-[0.68rem]"
        onClick={() => setLine(HOROSCOPES[Math.floor(Math.random() * HOROSCOPES.length)])}
      >
        Print another forecast ↻
      </button>
    </div>
  );
}

/* ---------- decorative mini crossword ---------- */
function MiniCrossword() {
  const cells: (string | null)[][] = [
    ["S", "U", "H", "A", "N"],
    ["H", null, "O", null, "E"],
    ["I", "T", "E", "R", "S"],
    ["P", null, "S", null, "O"],
    ["!", null, "T", null, "N"],
  ];
  return (
    <div className="comic-panel p-5">
      <h3 className="border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">Daily Crossword</h3>
      <div className="mx-auto mt-4 grid w-fit grid-cols-5 gap-1" aria-hidden="true">
        {cells.flatMap((row, r) =>
          row.map((c, i) => (
            <span
              key={`${r}-${i}`}
              className={`flex h-9 w-9 items-center justify-center border-2 border-ink font-mono text-sm font-bold ${
                c === null ? "bg-ink" : "bg-paper"
              } ${c === "!" ? "bg-gold" : ""}`}
            >
              {c}
            </span>
          ))
        )}
      </div>
      <p className="mt-3 text-center font-mono text-[0.62rem] uppercase tracking-widest text-brown">
        Today's theme: deadline puns. Down clues redacted for drama.
      </p>
    </div>
  );
}

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page G1" right="Games & Amusements" />

      <header className="relative mt-10">
        <div className="max-w-2xl">
          <p className="kicker">Games &amp; Amusements · No coins required</p>
          <h1 className="headline mt-2 text-[clamp(2.4rem,6vw,4rem)]">The Games Page</h1>
          <p className="deck mt-3 text-lg">
            Every respectable paper has one: puzzles, horoscopes, and today — an interactive
            feature you can play without leaving the article.
          </p>
        </div>
        <Burst size={118} rot={10} className="absolute -top-2 right-0 hidden md:inline-flex">
          PLAY ME — I'M PRINT
        </Burst>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* ===== THE FEATURE ARTICLE ===== */}
        <article className="min-w-0">
          <p className="kicker">Interactive Feature · World premiere, embedded live</p>
          <h2 className="headline mt-2 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95]">
            Deadline Dash
          </h2>
          <p className="deck mt-3">
            A small original platformer, reviewed favorably by its author. Play as the Gazette's
            star reporter: leap the ink bottles, grab the stars, and for the love of print —
            make the deadline.
          </p>
          <p className="byline mt-3 border-y border-ink py-2 text-brown">
            By Suhani · Staff game developer, reluctant playtester, keeper of the high score
          </p>

          <div className="mt-6 space-y-4 text-[0.96rem]">
            <p className="dropcap">
              It started as a dare against a to-do list. Somewhere between the ETL pipelines and
              the packet logs lived an unshakable suspicion that a portfolio should contain at
              least one thing built purely for joy. The result is below — not a screenshot, not a
              link out, but the actual game, set in type like any other article, playable exactly
              where you found it.
            </p>
          </div>

          {/* THE GAME, IN SITU */}
          <Reveal className="relative mt-7">
            <DeadlineDash />
          </Reveal>

          <div className="mt-8 space-y-4 text-[0.96rem]">
            <p>
              The mechanics are honest ones: one button, one verb — <em>jump</em>. Ink bottles and
              deadline stamps scroll in from the right at ever-less-forgiving speeds; gold stars
              hover where only a well-timed leap can reach them. Everything is drawn by hand on a
              single canvas, sixty times a second, with no engine and no dependencies — just
              requestAnimationFrame and stubbornness.
            </p>
            <p>
              Your best run is remembered between visits, stored the old-fashioned way (in your
              browser, like a clipping in a drawer). Sound effects included, dignity optional.
            </p>
          </div>

          <Reveal className="mt-8">
            <SpeechBubble cite="— The editorial board (also her), official review: ★★★★★">
              “Five stars. A triumph of the form. The reviewer may be biased, but the reviewer
              also wrote the review, so it's legally fine.”
            </SpeechBubble>
          </Reveal>

          {/* the making of */}
          <Reveal className="comic-panel mt-12 p-6">
            <h3 className="headline text-2xl">The Making Of: 60 Frames a Second</h3>
            <div className="mt-3 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <p className="font-comic text-lg text-pinkdeep">ONE CANVAS</p>
                <p className="mt-1 text-brown">A single 600×240 drawing surface. Skyline parallax, halftone corners, a reporter with a press hat — all paths and rectangles.</p>
              </div>
              <div>
                <p className="font-comic text-lg text-pinkdeep">ZERO ENGINES</p>
                <p className="mt-1 text-brown">No Phaser, no Unity — a hand-rolled loop with gravity, spawn tables, and collision checks you could read aloud at dinner.</p>
              </div>
              <div>
                <p className="font-comic text-lg text-pinkdeep">TWO SOUNDS</p>
                <p className="mt-1 text-brown">Square-wave jumps, triangle-wave stars, one sawtooth of pure deadline despair — synthesized live with the Web Audio API.</p>
              </div>
            </div>
          </Reveal>
        </article>

        {/* ===== SIDEBAR OF AMUSEMENTS ===== */}
        <aside className="space-y-8">
          <Reveal>
            <figure className="comic-panel p-3 pb-4">
              <div className="overflow-hidden border-2 border-ink">
                <img
                  src={IMAGES.arcadeCabinet}
                  alt="Comic illustration of a retro arcade cabinet running Deadline Dash"
                  className="block w-full transition-transform duration-500 hover:scale-[1.04]"
                  width={480}
                  height={600}
                />
              </div>
              <figcaption className="byline mt-2 text-brown">
                The cabinet this article dreams of being. (It fits better in print.)
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={80}>
            <div className="comic-panel p-5">
              <h3 className="border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">House Rules</h3>
              <ul className="mt-3 space-y-2.5 font-mono text-[0.74rem]">
                <li className="flex justify-between gap-2 border-b border-dotted border-brown pb-2"><span>JUMP</span><b>SPACE / ↑ / CLICK</b></li>
                <li className="flex justify-between gap-2 border-b border-dotted border-brown pb-2"><span>INK BOTTLE</span><b>AVOID, OBVIOUSLY</b></li>
                <li className="flex justify-between gap-2 border-b border-dotted border-brown pb-2"><span>GOLD STAR</span><b>+5 POINTS</b></li>
                <li className="flex justify-between gap-2 border-b border-dotted border-brown pb-2"><span>SPEED</span><b>ALWAYS RISING</b></li>
                <li className="flex justify-between gap-2"><span>THE DEADLINE</span><b className="text-pinkdeep">NON-NEGOTIABLE</b></li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}><TelexTest /></Reveal>
          <Reveal delay={160}><DevScope /></Reveal>
          <Reveal delay={200}><MiniCrossword /></Reveal>
        </aside>
      </div>
    </div>
  );
}
