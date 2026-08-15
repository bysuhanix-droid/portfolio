import { useState } from "react";

type Particle = { id: number; dx: number; dy: number; rot: number; glyph: string; delay: number };

const GLYPHS = ["★", "✦", "!", "✎", "☆"];

/**
 * The paper's mascot — a friendly ink-and-newsprint blob who waves hello,
 * blinks, glances around, and throws a little confetti when you say hi.
 * Pure inline SVG + CSS keyframes, no dependencies.
 */
export default function Mascot({ className = "" }: { className?: string }) {
  const [popping, setPopping] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  const greet = () => {
    setPopping(true);
    window.setTimeout(() => setPopping(false), 500);

    const next: Particle[] = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      dx: Math.round((Math.random() - 0.5) * 160),
      dy: Math.round(-60 - Math.random() * 70),
      rot: Math.round((Math.random() - 0.5) * 90),
      glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      delay: Math.round(Math.random() * 90),
    }));
    setParticles((p) => [...p, ...next]);
    window.setTimeout(() => {
      setParticles((p) => p.filter((particle) => !next.includes(particle)));
    }, 950);
  };

  return (
    <button
      type="button"
      onClick={greet}
      aria-label="Say hi to the Gazette mascot"
      className={`group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left ${className}`}
    >
      {/* confetti particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="mascot-particle font-comic text-pinkdeep"
          style={
            {
              left: "50%",
              top: "38%",
              "--px": `${p.dx}px`,
              "--py": `${p.dy}px`,
              "--pr": `${p.rot}deg`,
              animationDelay: `${p.delay}ms`,
            } as React.CSSProperties
          }
          aria-hidden="true"
        >
          {p.glyph}
        </span>
      ))}

      <svg
        viewBox="0 0 640 800"
        className={`mascot-float block w-full transition-transform duration-300 group-hover:scale-[1.02] ${popping ? "mascot-pop" : ""}`}
        role="img"
        aria-hidden="true"
      >
        {/* backdrop dot grid */}
        <rect width="640" height="800" className="fill-cream" />
        {Array.from({ length: 12 }).flatMap((_, r) =>
          Array.from({ length: 15 }).map((_, c) => (
            <circle key={`dot-${r}-${c}`} cx={20 + c * 44} cy={20 + r * 66} r="2" className="fill-ink" opacity="0.08" />
          ))
        )}

        {/* floating sparkles */}
        <g className="mascot-sparkle" style={{ animationDelay: "0.2s" }}>
          <path d="M96 120 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6Z" className="fill-gold" />
        </g>
        <g className="mascot-sparkle" style={{ animationDelay: "1.1s" }}>
          <path d="M552 210 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4Z" className="fill-pinkdeep" />
        </g>
        <g className="mascot-sparkle" style={{ animationDelay: "0.6s" }}>
          <circle cx="86" cy="470" r="5" className="fill-pinkdeep" />
        </g>

        {/* ===== desk / counter (behind body) ===== */}
        <rect x="118" y="612" width="404" height="20" className="fill-ink" />
        <rect x="100" y="628" width="440" height="14" className="fill-ink" />

        {/* ===== body / head silhouette ===== */}
        <path
          d="M320 96
             C 410 96 452 190 450 296
             C 449 366 432 402 444 460
             L 444 610
             L 196 610
             L 196 460
             C 208 402 191 366 190 296
             C 188 190 230 96 320 96 Z"
          className="fill-paper"
          stroke="var(--color-ink)"
          strokeWidth="9"
          strokeLinejoin="round"
        />

        {/* hair — bob with fringe */}
        <path
          d="M320 88
             C 224 88 176 176 178 280
             C 179 330 190 366 196 392
             L 236 392
             C 226 348 222 300 232 258
             C 300 274 348 274 412 258
             C 422 300 418 348 408 392
             L 448 392
             C 454 366 465 330 466 280
             C 468 176 416 88 320 88 Z"
          className="fill-ink"
        />
        {/* hairline highlight strip */}
        <path
          d="M234 254 C 300 272 348 272 410 254"
          fill="none"
          stroke="var(--color-pinkdeep)"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* face */}
        <g className="mascot-eyes">
          <circle cx="278" cy="330" r="11" className="fill-ink" />
          <circle cx="366" cy="330" r="11" className="fill-ink" />
        </g>
        {/* blinking eyelids */}
        <rect x="264" y="313" width="28" height="26" className="mascot-lid fill-paper" />
        <rect x="352" y="313" width="28" height="26" className="mascot-lid fill-paper" />

        <path
          d="M270 384 C 296 410 348 410 374 384"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* left sleeve (static, resting in front of the body on the desk) */}
        <path
          d="M198 560 L170 616 L170 660 L292 660 L292 596 L268 560 Z"
          className="fill-pink"
          stroke="var(--color-ink)"
          strokeWidth="7"
          strokeLinejoin="round"
        />

        {/* right arm — waving */}
        <g className="mascot-arm">
          <path
            d="M442 560 L470 508 L500 512 L512 552 L474 616 L400 616 L400 570 Z"
            className="fill-pink"
            stroke="var(--color-ink)"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        </g>

        {/* motion swish lines beside the waving hand */}
        <g className="mascot-swish" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M520 470 C 538 478 540 496 528 508" />
          <path d="M540 500 C 560 504 566 522 552 536" />
          <path d="M508 440 C 524 442 532 456 524 470" />
        </g>
      </svg>
    </button>
  );
}
