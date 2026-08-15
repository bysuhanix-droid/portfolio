import { PROJECTS } from "../data";
import { href } from "../lib/router";
import { Reveal } from "../lib/hooks";
import { Burst, Folio } from "../components/Bits";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page A2" right="Front-Page Features" />

      <header className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="kicker">Front-Page Features · The Three-Panel Special</p>
          <h1 className="headline mt-2 text-[clamp(2.4rem,6vw,4rem)]">Three Panels, Three Beats</h1>
          <p className="deck mt-3 text-lg">
            Every project below shipped, scaled, and survived peer review. Each gets its own full
            article — the way serious journalism demands.
          </p>
        </div>
        <Burst size={120} rot={-8}>3 SHIPPED STORIES</Burst>
      </header>

      <div className="mt-12 flex flex-col gap-14">
        {PROJECTS.map((p, i) => (
          <Reveal
            key={p.slug}
            as="article"
            className={`comic-panel relative grid p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 ${
              i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
            }`}
          >
            <figure className="relative">
              <div className="group overflow-hidden border-[3px] border-ink">
                <img
                  src={p.image}
                  alt={`${p.title} — comic panel illustration`}
                  className="block w-full transition-transform duration-500 group-hover:scale-[1.05]"
                  width={640}
                  height={420}
                />
              </div>
              <figcaption className="byline mt-2 text-brown">{p.caption}</figcaption>
              <Burst
                size={96}
                rot={i % 2 ? -10 : 10}
                className="absolute -top-5 right-2"
                bg={i % 2 ? "var(--color-pink)" : undefined}
              >
                {p.burst}
              </Burst>
            </figure>

            <div className="mt-6 lg:mt-0">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-brown">
                  {p.num} · {p.date}
                </span>
                <span className="font-comic text-lg text-pinkdeep">{p.tag}</span>
              </div>
              <h2 className="headline mt-2 text-3xl leading-tight sm:text-4xl">
                <a href={href(`/projects/${p.slug}`)} className="hl-link">{p.title}</a>
              </h2>
              <p className="deck mt-3">{p.deck}</p>

              <ul className="mt-4 space-y-2 text-sm">
                {p.bullets.slice(0, 2).map((b, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-0.5 text-pinkdeep" aria-hidden="true">▣</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.dossier[0].value.split(" · ").slice(0, 5).map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t-2 border-dashed border-brown pt-4">
                <a className="btn-press !py-2.5 !text-[0.72rem]" href={href(`/projects/${p.slug}`)}>
                  Read the full story →
                </a>
                <span className="font-mono text-[0.62rem] uppercase tracking-widest text-brown">
                  Continued in the same paper, conveniently
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
