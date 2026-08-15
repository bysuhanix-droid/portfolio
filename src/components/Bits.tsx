import type { ReactNode } from "react";

/* starburst sticker */
export function Burst({
  children,
  size = 110,
  rot = 8,
  className = "",
  bg,
}: {
  children: ReactNode;
  size?: number;
  rot?: number;
  className?: string;
  bg?: string;
}) {
  return (
    <span
      className={`burst-star ${className}`}
      style={
        {
          width: size,
          height: size,
          fontSize: size * 0.145,
          padding: size * 0.14,
          "--rot": `${rot}deg`,
          background: bg,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

/* torn paper edge */
export function TornEdge({ fill = "var(--color-paper)", flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <svg
      className="block w-full -mb-px"
      style={{ height: 18, transform: flip ? "scaleY(-1)" : undefined }}
      viewBox="0 0 300 20"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        points="0,20 0,8 10,14 20,4 30,12 40,2 50,10 60,3 70,13 80,5 90,15 100,6 110,16 120,4 130,12 140,2 150,10 160,3 170,14 180,6 190,16 200,4 210,12 220,2 230,10 240,3 250,14 260,6 270,16 280,4 290,12 300,8 300,20"
        fill={fill}
      />
    </svg>
  );
}

/* folio line that tops every inside page */
export function Folio({ left, right }: { left: string; right: string }) {
  return (
    <div className="folio">
      <span>{left}</span>
      <span className="hidden sm:inline">The Suhani Times</span>
      <span>{right}</span>
    </div>
  );
}

export function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-9 max-w-2xl">
      <p className="kicker">{kicker}</p>
      <h1 className="headline mt-2 text-4xl sm:text-5xl">{title}</h1>
      {children}
    </header>
  );
}

export function SpeechBubble({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <blockquote className="speech-bubble">
      {children}
      {cite && (
        <cite className="mt-8 block font-mono text-[0.72rem] uppercase tracking-wider text-brown not-italic">
          {cite}
        </cite>
      )}
    </blockquote>
  );
}

export function Stamp({ children }: { children: ReactNode }) {
  return <span className="stamp">{children}</span>;
}

/* the daily grind — 3-panel comic strip (inline SVG) */
export function ComicStrip() {
  const frame = "fill-none stroke-ink";
  return (
    <div className="comic-panel p-3 sm:p-4" role="img" aria-label="A three-panel comic strip: Idea, Code, Ship">
      <div className="mb-2 flex items-baseline justify-between px-1">
        <span className="font-comic text-lg tracking-wide">THE DAILY GRIND</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-brown">
          by Suhani · syndicated weekly
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {/* panel 1 — idea */}
        <svg viewBox="0 0 200 150" className="w-full border-2 border-ink bg-paper">
          <rect x="0" y="0" width="200" height="150" className="fill-paper" />
          <circle cx="70" cy="95" r="26" className="fill-pink" stroke="#32231a" strokeWidth="3" />
          <path d="M56 92 q4 -6 8 0 M78 92 q4 -6 8 0" className={frame} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M60 106 q10 8 20 0" className={frame} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M105 55 q14 -26 34 -8 q18 14 2 32 q-10 11 -22 4 q-20 -8 -14 -28Z" fill="#E1AC3D" stroke="#32231a" strokeWidth="3" />
          <line x1="150" y1="40" x2="162" y2="28" stroke="#32231a" strokeWidth="3" />
          <line x1="158" y1="58" x2="174" y2="54" stroke="#32231a" strokeWidth="3" />
          <line x1="140" y1="30" x2="146" y2="16" stroke="#32231a" strokeWidth="3" />
          <text x="14" y="28" fontFamily="Bangers" fontSize="22" fill="#32231a" transform="rotate(-4 14 28)">IDEA!</text>
        </svg>
        {/* panel 2 — code */}
        <svg viewBox="0 0 200 150" className="w-full border-2 border-ink bg-paper">
          <rect x="0" y="0" width="200" height="150" className="fill-paper" />
          <rect x="45" y="30" width="110" height="72" fill="#32231a" stroke="#32231a" strokeWidth="3" />
          <rect x="52" y="37" width="96" height="58" fill="#FBF6EE" />
          <rect x="58" y="44" width="40" height="6" fill="#D98A82" />
          <rect x="58" y="56" width="64" height="6" fill="#E8DBC1" stroke="#32231a" strokeWidth="1" />
          <rect x="66" y="68" width="52" height="6" fill="#E1AC3D" />
          <rect x="66" y="80" width="30" height="6" fill="#D98A82" />
          <rect x="35" y="108" width="130" height="12" fill="#E8DBC1" stroke="#32231a" strokeWidth="3" />
          <text x="20" y="140" fontFamily="Bangers" fontSize="17" fill="#32231a">CODE CODE CODE CODE…</text>
          <path d="M168 42 l10 -10 M178 42 l-10 -10" stroke="#32231a" strokeWidth="3" />
        </svg>
        {/* panel 3 — ship */}
        <svg viewBox="0 0 200 150" className="w-full border-2 border-ink bg-paper">
          <rect x="0" y="0" width="200" height="150" className="fill-paper" />
          <path d="M100 22 L118 66 L112 66 L112 96 L88 96 L88 66 L82 66 Z" fill="#D98A82" stroke="#32231a" strokeWidth="3" />
          <circle cx="100" cy="58" r="7" fill="#FBF6EE" stroke="#32231a" strokeWidth="2.5" />
          <path d="M88 96 L76 116 L94 104 Z M112 96 L124 116 L106 104 Z" fill="#E1AC3D" stroke="#32231a" strokeWidth="3" />
          <path d="M100 118 q-6 10 0 18 q6 -8 0 -18Z" fill="#E1AC3D" stroke="#32231a" strokeWidth="2.5" />
          <path d="M40 40 l6 6 M46 40 l-6 6" stroke="#32231a" strokeWidth="2.5" />
          <path d="M152 70 l6 6 M158 70 l-6 6" stroke="#32231a" strokeWidth="2.5" />
          <circle cx="150" cy="34" r="3" fill="#E1AC3D" stroke="#32231a" strokeWidth="2" />
          <circle cx="52" cy="86" r="3" fill="#E1AC3D" stroke="#32231a" strokeWidth="2" />
          <text x="18" y="140" fontFamily="Bangers" fontSize="22" fill="#32231a" transform="rotate(-3 18 140)">SHIP IT!</text>
        </svg>
      </div>
    </div>
  );
}
