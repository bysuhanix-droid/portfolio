import { CLASSIFIEDS, CONTACTS } from "../data";
import { Reveal } from "../lib/hooks";
import { Folio, SpeechBubble, Stamp } from "../components/Bits";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Folio left="Page D1" right="Classifieds" />

      <header className="mt-10 max-w-2xl">
        <p className="kicker">Classifieds · Small print, big intentions</p>
        <h1 className="headline mt-2 text-[clamp(2.4rem,6vw,4rem)]">The Classifieds</h1>
        <p className="deck mt-3 text-lg">
          Lost bugs, found features, personals from lonely semicolons — and one very serious
          notice, highlighted below, about working together.
        </p>
      </header>

      {/* the featured ad */}
      <Reveal className="classified-ad featured relative mt-10 grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative">
          <span className="absolute -top-3 left-0 -rotate-3 bg-gold px-2 py-0.5 font-mono text-[0.6rem] font-bold uppercase tracking-widest text-ink">
            ★ Featured notice ★
          </span>
          <h2 className="headline mt-2 text-3xl sm:text-4xl">Situations Wanted: Great Teams</h2>
          <p className="mt-4 max-w-lg text-beige">
            Open to internships, collaborations, and full-stack, data, ML, or security projects
            worth breaking a few things for. Responds fast. Brings own rubber duck. Will absolutely
            ship on time and then refactor it on the weekend for fun.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Internships", "Collabs", "Hackathons", "OSS", "Security research"].map((t) => (
              <span key={t} className="border-2 border-beige px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-beige">
                {t}
              </span>
            ))}
          </div>
        </div>
        <ul className="self-center font-mono text-[0.8rem]">
          {CONTACTS.map((c) => (
            <li key={c.label} className="border-t border-brown py-3 first:border-t-0 first:pt-0 last:pb-0">
              <span className="block text-[0.6rem] uppercase tracking-widest text-pink">{c.icon} {c.label}</span>
              {c.href ? (
                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                   className="mt-0.5 inline-block font-bold text-paper underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold">
                  {c.value}
                </a>
              ) : (
                <span className="mt-0.5 block font-bold text-paper">{c.value}</span>
              )}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* the smaller ads */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CLASSIFIEDS.map((ad, i) => (
          <Reveal key={ad.head} delay={(i % 3) * 100} className="classified-ad">
            <p className="border-b border-ink pb-1.5 font-comic text-lg uppercase tracking-wide text-pinkdeep">
              {ad.head}
            </p>
            <p className="mt-2.5 text-[0.85rem]">{ad.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 max-w-2xl">
        <SpeechBubble cite="— response time: usually before your email leaves the outbox">
          “Slip me a line under the door of the newsroom. Or, you know, email. Email also works
          and is frankly easier to find.”
        </SpeechBubble>
      </Reveal>

      <div className="mt-14 flex items-center justify-between border-t-4 border-ink pt-5">
        <Stamp>Ad accepted</Stamp>
        <p className="font-mono text-[0.62rem] uppercase tracking-widest text-brown">
          Rates: one interesting problem per inquiry · No bug too weird
        </p>
      </div>
    </div>
  );
}
