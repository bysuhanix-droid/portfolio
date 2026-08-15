import { DEPARTMENTS } from "../data";
import { Reveal, useCountUp } from "../lib/hooks";
import { Folio, Burst } from "../components/Bits";

const TILTS = ["-1.4deg", "1.1deg", "-0.7deg", "1.6deg", "-1.1deg", "0.8deg", "-1.6deg", "1.3deg"];

function Stat({ n, label }: { n: number; label: string }) {
  const { ref, value } = useCountUp(n, 1100);
  return (
    <div className="text-center">
      <span ref={ref} className="font-display text-4xl text-pinkdeep sm:text-5xl">{value}+</span>
      <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-widest text-brown">{label}</p>
    </div>
  );
}

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page B2" right="The Skill Tree" />

      <header className="relative mt-10 max-w-2xl">
        <p className="kicker">The Skill Tree · Department Directory</p>
        <h1 className="headline mt-2 text-[clamp(2.4rem,6vw,4rem)]">What's in the Toolkit</h1>
        <p className="deck mt-3 text-lg">
          Every newsroom runs on departments. This one runs on seven — each with its own desk,
          its own beat, and its own clearance level.
        </p>
        <Burst size={96} rot={-9} className="absolute -right-2 top-0 hidden sm:inline-flex">
          EXTRA! EXTRA!
        </Burst>
      </header>

      {/* by the numbers */}
      <Reveal className="comic-panel relative mt-8 grid grid-cols-2 gap-6 overflow-hidden p-6 sm:grid-cols-4">
        <div className="halftone-pink pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full" aria-hidden="true" />
        <Stat n={5} label="Languages written daily-ish" />
        <Stat n={30} label="Tools in the press room" />
        <Stat n={7} label="Beats covered simultaneously" />
        <Stat n={100} label="% bugs eventually defeated" />
      </Reveal>

      <div className="mt-14 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {DEPARTMENTS.map((d, i) => (
          <Reveal
            key={d.title}
            as="article"
            delay={(i % 3) * 110}
            className="clipping comic-panel relative flex h-full flex-col p-5 pt-7"
            style={{ "--tilt": TILTS[i % TILTS.length] } as React.CSSProperties}
          >
            <span className="pin-dot" aria-hidden="true" />
            <div className="halftone pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full" aria-hidden="true" />

            <span
              className="sfx-tag burst-star absolute -right-4 -top-4 !h-14 !w-14 !p-1.5 !text-[0.52rem]"
              style={{ "--rot": `${(i % 2 === 0 ? -1 : 1) * (8 + i * 2)}deg` } as React.CSSProperties}
            >
              {d.sfx}
            </span>

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-cream font-display text-base" aria-hidden="true">
                  {d.icon}
                </span>
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-widest text-brown">{d.dept}</p>
                  <h2 className="headline mt-0.5 text-2xl">{d.title}</h2>
                </div>
              </div>
              <span className="mt-1 shrink-0 rotate-3 border-2 border-ink bg-gold px-2 py-0.5 font-comic text-sm">
                DEPT. {i + 1}
              </span>
            </div>
            <p className="mt-2 text-sm text-brown">{d.blurb}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {d.chips.map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="mb-1 flex justify-between font-mono text-[0.6rem] uppercase tracking-widest text-brown">
                <span>Signal strength</span>
                <span className="font-bold text-ink">{d.meter}%</span>
              </div>
              <div className="meter gauge-track" role="img" aria-label={`Proficiency ${d.meter} percent`}>
                <div className="meter-fill" style={{ "--fill": `${d.meter}%` } as React.CSSProperties} />
              </div>
              <p className="stamp mt-3 block w-fit text-[0.62rem]">
                {d.clearance}
              </p>
            </div>
          </Reveal>
        ))}

        {/* the eighth card: a want-ad for the next skill */}
        <Reveal
          as="article"
          delay={220}
          className="clipping comic-panel relative flex h-full flex-col items-center justify-center border-dashed p-5 pt-7 text-center"
          style={{ "--tilt": TILTS[DEPARTMENTS.length % TILTS.length] } as React.CSSProperties}
        >
          <span className="pin-dot" aria-hidden="true" />
          <p className="font-comic text-2xl leading-tight">HELP WANTED:</p>
          <p className="mt-1 font-comic text-2xl leading-tight text-pinkdeep">NEXT SKILL</p>
          <p className="mt-3 max-w-[26ch] text-sm text-brown">
            Currently interviewing Rust and Kubernetes for the night shift. References checked.
            Offers welcome via the Classifieds.
          </p>
          <span className="mt-4 rotate-[-4deg] border-2 border-dashed border-brown px-3 py-1 font-mono text-[0.62rem] uppercase tracking-widest text-brown">
            This space deliberately reserved
          </span>
        </Reveal>
      </div>
    </div>
  );
}
