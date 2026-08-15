import { PROJECTS, getProject } from "../data";
import { href } from "../lib/router";
import { Reveal } from "../lib/hooks";
import { Burst, Folio, Stamp } from "../components/Bits";

export default function ProjectArticle({ slug }: { slug: string }) {
  const p = getProject(slug);
  if (!p) return null;

  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page A2 · Feature" right={p.num} />

      <article className="mx-auto max-w-3xl">
        <p className="kicker mt-10">{p.beat} · Filed {p.date}</p>
        <h1 className="headline mt-3 text-[clamp(2.2rem,6vw,3.8rem)] leading-[0.95]">{p.title}</h1>
        <p className="deck mt-4 text-lg">{p.deck}</p>
        <p className="byline mt-4 border-y border-ink py-2 text-brown">
          By Suhani · Correspondent, builder, and defendant in her own post-mortems
        </p>

        <Reveal>
          <figure className="relative mt-8">
            <div className="overflow-hidden border-[3px] border-ink">
              <img src={p.image} alt={`${p.title} — comic panel illustration`} className="block w-full" width={900} height={590} />
            </div>
            <figcaption className="byline mt-2 flex flex-wrap items-center justify-between gap-3 text-brown">
              <span>{p.caption}</span>
              <Stamp>On the record</Stamp>
            </figcaption>
            <Burst size={104} rot={12} className="absolute -top-6 -right-3 sm:-right-8">{p.burst}</Burst>
          </figure>
        </Reveal>

        <Reveal className="mt-8 space-y-4 text-[0.98rem]">
          <p className="dropcap">{p.body[0]}</p>
          <p>{p.body[1]}</p>
        </Reveal>

        <Reveal>
          <blockquote className="relative my-9 border-y-4 border-ink py-5 text-center">
            <p className="mx-auto max-w-xl font-comic text-2xl leading-snug text-pinkdeep">{p.pull}</p>
          </blockquote>
        </Reveal>

        <Reveal className="space-y-4 text-[0.98rem]">
          <p>{p.body[2]}</p>
        </Reveal>

        {/* stats */}
        <Reveal className="comic-panel mt-9 grid grid-cols-3 gap-4 p-5 text-center">
          {p.stats.map((s) => (
            <div key={s.small}>
              <p className="font-display text-2xl text-pinkdeep sm:text-3xl">{s.big}</p>
              <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-widest text-brown sm:text-[0.62rem]">{s.small}</p>
            </div>
          ))}
        </Reveal>

        {/* dossier + bullets */}
        <div className="mt-9 grid gap-7 sm:grid-cols-[1fr_1.3fr]">
          <Reveal className="comic-panel h-fit p-5">
            <h2 className="border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">The Dossier</h2>
            <dl className="mt-2 font-mono text-[0.72rem]">
              {p.dossier.map((d) => (
                <div key={d.label} className="border-b border-dotted border-brown py-2.5">
                  <dt className="uppercase tracking-widest text-brown">{d.label}</dt>
                  <dd className="mt-0.5 font-bold">{d.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={100} className="comic-panel p-5">
            <h2 className="border-b-2 border-ink pb-2 font-display text-lg uppercase tracking-wide">Findings, on record</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {p.bullets.map((b, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-comic text-lg leading-none text-pinkdeep">{i + 1}.</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* prev / next */}
        <nav className="rule-thick mt-12 grid gap-4 pt-6 sm:grid-cols-2" aria-label="More features">
          <a href={href(`/projects/${prev.slug}`)} className="group border-2 border-ink bg-paper p-4 transition-transform hover:-translate-y-1">
            <span className="font-mono text-[0.6rem] uppercase tracking-widest text-brown">← Previous feature</span>
            <p className="headline mt-1 text-xl group-hover:text-pinkdeep">{prev.title}</p>
          </a>
          <a href={href(`/projects/${next.slug}`)} className="group border-2 border-ink bg-paper p-4 text-right transition-transform hover:-translate-y-1">
            <span className="font-mono text-[0.6rem] uppercase tracking-widest text-brown">Next feature →</span>
            <p className="headline mt-1 text-xl group-hover:text-pinkdeep">{next.title}</p>
          </a>
        </nav>
      </article>
    </div>
  );
}
