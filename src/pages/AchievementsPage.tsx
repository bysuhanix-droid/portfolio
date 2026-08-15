import { BADGES } from "../data";
import { href } from "../lib/router";
import { Reveal, useCountUp } from "../lib/hooks";
import { Burst, Folio, Stamp } from "../components/Bits";

export default function AchievementsPage() {
  const { ref, value } = useCountUp(BADGES.length, 1400);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page C1" right="The Trophy Room" />

      <header className="relative mt-10 flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-xl">
          <p className="kicker">Level Progress · Society &amp; Trophies</p>
          <h1 className="headline mt-2 text-[clamp(2.4rem,6vw,4rem)]">Achievements Unlocked</h1>
          <p className="deck mt-3 text-lg">
            Medals, certificates, and grind statistics — pinned to the newsroom corkboard,
            verified by at least one witness (self).
          </p>
        </div>
        <div className="relative inline-flex items-baseline gap-3 border-[3px] border-ink bg-gold px-6 py-3 shadow-[6px_6px_0_var(--color-ink)]">
          <span ref={ref} className="font-display text-5xl">{value}</span>
          <span className="font-mono text-xs font-bold uppercase tracking-widest">/ {BADGES.length} unlocked</span>
        </div>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {BADGES.map((b, i) => (
          <Reveal
            key={b.title}
            as="article"
            delay={(i % 4) * 90}
            className={`badge-card ${b.tone === "gold" ? "gold" : b.tone === "pink" ? "pink" : ""}`}
          >
            <span className="b-icon" aria-hidden="true">{b.icon}</span>
            <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-widest text-brown">{b.label}</p>
            <h2 className="mt-1.5 font-display text-[1.02rem] leading-snug">{b.title}</h2>
            {b.tone !== "plain" && (
              <div className="mt-3"><Stamp>Rare drop</Stamp></div>
            )}
          </Reveal>
        ))}
      </div>

      {/* the corkboard strip */}
      <Reveal className="comic-panel relative mt-12 overflow-hidden p-7">
        <Burst size={100} rot={-10} className="absolute -top-5 right-4" bg="var(--color-pink)">
          NEXT: LEVEL UP
        </Burst>
        <h2 className="headline text-2xl">The Grind, In Numbers</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl text-pinkdeep">50 teams</p>
            <p className="mt-1 text-sm text-brown">entered CodeMate's Data &amp; AI track. One first-place trophy changed addresses.</p>
          </div>
          <div>
            <p className="font-display text-3xl text-pinkdeep">4 certifications</p>
            <p className="mt-1 text-sm text-brown">IBM twice, 5G fundamentals once, and the unofficial one in “closing 47 tabs at 2 AM”.</p>
          </div>
          <div>
            <p className="font-display text-3xl text-pinkdeep">∞ curiosity</p>
            <p className="mt-1 text-sm text-brown">the stat that refuses to cap out. Currently training it on Italian, German, and Rust.</p>
          </div>
        </div>
        <div className="mt-6 border-t-2 border-dashed border-brown pt-4">
          <a href={href("/contact")} className="btn-press !py-2.5 !text-[0.72rem]">
            Nominate her for the next one → Classifieds
          </a>
        </div>
      </Reveal>
    </div>
  );
}
