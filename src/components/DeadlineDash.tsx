import { useEffect, useRef, useState } from "react";

type GameState = "ready" | "playing" | "over";

const W = 600;
const H = 240;
const GROUND = H - 44;
const BEST_KEY = "suhani-deadline-dash-best";

/* tiny retro sound engine */
class Blip {
  ctx: AudioContext | null = null;
  muted = false;
  ensure() {
    if (!this.ctx) {
      try {
        this.ctx = new AudioContext();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  }
  play(freq: number, dur = 0.09, type: OscillatorType = "square", slide = 0) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }
}

export default function DeadlineDash() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      return 0;
    }
  });
  const [soundOn, setSoundOn] = useState(true);
  const soundRef = useRef(new Blip());
  const engagedRef = useRef(false);

  useEffect(() => {
    soundRef.current.muted = !soundOn;
  }, [soundOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const C = {
      cream: "#F6EEE3", paper: "#FBF6EE", beige: "#E8DBC1", pink: "#E9B4AC",
      pinkDeep: "#D98A82", ink: "#32231A", brown: "#7C5539", gold: "#E1AC3D",
    };

    let state: GameState = "ready";
    let frame = 0;
    let raf = 0;
    let speed = 4;
    let sc = 0;
    let spawnT = 60;
    let coinT = 90;
    let player = { x: 64, y: GROUND - 46, vy: 0, w: 26, h: 46, jumping: false };
    let obstacles: { x: number; y: number; w: number; h: number; kind: number }[] = [];
    let coins: { x: number; y: number; r: number }[] = [];
    let pops: { x: number; y: number; t: number; txt: string }[] = [];
    let bestLocal = Number(localStorage.getItem(BEST_KEY)) || 0;

    const sfx = soundRef.current;

    const reset = () => {
      player = { x: 64, y: GROUND - 46, vy: 0, w: 26, h: 46, jumping: false };
      obstacles = [];
      coins = [];
      pops = [];
      sc = 0;
      speed = 4;
      spawnT = 70;
      coinT = 90;
      frame = 0;
      state = "playing";
      setScore(0);
    };

    const jump = () => {
      engagedRef.current = true;
      if (state === "ready" || state === "over") {
        reset();
        sfx.play(220, 0.12, "square", 220);
        return;
      }
      if (!player.jumping) {
        player.vy = -12.2;
        player.jumping = true;
        sfx.play(330, 0.1, "square", 240);
      }
    };

    const onPointer = (e: Event) => {
      e.preventDefault();
      jump();
    };
    canvas.addEventListener("mousedown", onPointer);
    canvas.addEventListener("touchstart", onPointer, { passive: false });

    const onKey = (e: KeyboardEvent) => {
      if ((e.code === "Space" || e.code === "ArrowUp") && engagedRef.current) {
        e.preventDefault();
        jump();
      }
    };
    document.addEventListener("keydown", onKey);

    const overlap = (a: typeof player, o: { x: number; y: number; w: number; h: number }) =>
      a.x + 4 < o.x + o.w && a.x + a.w - 4 > o.x && a.y + 6 < o.y + o.h && a.y + a.h > o.y;

    const update = () => {
      frame++;
      player.vy += 0.62;
      player.y += player.vy;
      if (player.y > GROUND - player.h) {
        player.y = GROUND - player.h;
        player.vy = 0;
        player.jumping = false;
      }

      if (--spawnT <= 0) {
        const h = 30 + Math.random() * 34;
        obstacles.push({ x: W + 16, y: GROUND - h, w: 20 + Math.random() * 10, h, kind: Math.floor(Math.random() * 2) });
        spawnT = Math.max(38, 88 - speed * 5) + Math.random() * 30;
      }
      if (--coinT <= 0) {
        coins.push({ x: W + 16, y: GROUND - 70 - Math.random() * 70, r: 10 });
        coinT = 80 + Math.random() * 70;
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= speed;
        if (o.x + o.w < -10) { obstacles.splice(i, 1); continue; }
        if (overlap(player, o)) {
          state = "over";
          sfx.play(220, 0.35, "sawtooth", -160);
          if (sc > bestLocal) {
            bestLocal = sc;
            setBest(sc);
            try { localStorage.setItem(BEST_KEY, String(sc)); } catch { /* private mode */ }
          }
        }
      }
      for (let j = coins.length - 1; j >= 0; j--) {
        const c = coins[j];
        c.x -= speed;
        if (c.x < -14) { coins.splice(j, 1); continue; }
        const dx = player.x + player.w / 2 - c.x;
        const dy = player.y + player.h / 2 - c.y;
        if (Math.sqrt(dx * dx + dy * dy) < 30) {
          pops.push({ x: c.x, y: c.y, t: 40, txt: "+5" });
          coins.splice(j, 1);
          sc += 5;
          sfx.play(880, 0.08, "triangle", 220);
        }
      }
      for (let k = pops.length - 1; k >= 0; k--) {
        pops[k].y -= 1;
        if (--pops[k].t <= 0) pops.splice(k, 1);
      }

      if (frame % 6 === 0) {
        sc += 1;
        setScore(sc);
      }
      speed += 0.0022;
    };

    /* ---------- drawing ---------- */
    const star = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.45;
        const a = (Math.PI / 5) * i - Math.PI / 2;
        ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
      }
      ctx.closePath();
    };

    const drawPlayer = () => {
      const { x, y, w, h } = player;
      const run = Math.floor(frame / 6) % 2 === 0 && !player.jumping;
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = C.ink;
      /* legs */
      ctx.fillStyle = C.brown;
      if (player.jumping) {
        ctx.fillRect(x + 3, y + h - 10, 8, 10);
        ctx.fillRect(x + w - 11, y + h - 14, 8, 14);
      } else if (run) {
        ctx.fillRect(x + 2, y + h - 10, 8, 10);
        ctx.fillRect(x + w - 12, y + h - 8, 8, 8);
      } else {
        ctx.fillRect(x + 3, y + h - 8, 8, 8);
        ctx.fillRect(x + w - 11, y + h - 10, 8, 10);
      }
      ctx.strokeRect(x + 2, y + h - 10, 8, 10);
      ctx.strokeRect(x + w - 12, y + h - 12, 8, 12);
      /* body */
      ctx.fillStyle = C.pinkDeep;
      ctx.fillRect(x, y + 14, w, h - 26);
      ctx.strokeRect(x, y + 14, w, h - 26);
      /* satchel strap */
      ctx.strokeStyle = C.ink;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 16);
      ctx.lineTo(x + w - 2, y + 30);
      ctx.stroke();
      /* head */
      ctx.fillStyle = C.paper;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 8, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.ink;
      ctx.stroke();
      /* press hat */
      ctx.fillStyle = C.gold;
      ctx.fillRect(x + 2, y - 4, w - 4, 7);
      ctx.strokeRect(x + 2, y - 4, w - 4, 7);
      /* eye */
      ctx.fillStyle = C.ink;
      ctx.fillRect(x + w - 8, y + 6, 3, 3);
    };

    const drawObstacle = (o: { x: number; y: number; w: number; h: number; kind: number }) => {
      ctx.fillStyle = C.ink;
      if (o.kind === 0) {
        /* ink bottle */
        ctx.fillRect(o.x + o.w / 2 - 5, o.y, 10, 8);
        ctx.fillRect(o.x, o.y + 8, o.w, o.h - 8);
        ctx.fillStyle = C.gold;
        ctx.fillRect(o.x + 4, o.y + 14, o.w - 8, 8);
      } else {
        /* deadline stamp */
        ctx.fillRect(o.x, o.y + o.h - 14, o.w, 14);
        ctx.fillRect(o.x + o.w / 2 - 5, o.y, 10, o.h - 14);
        ctx.fillStyle = C.pinkDeep;
        ctx.fillRect(o.x + o.w / 2 - 5, o.y, 10, 10);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = C.cream;
      ctx.fillRect(0, 0, W, H);

      /* halftone corner */
      ctx.fillStyle = "rgba(217,138,130,0.25)";
      for (let gx = W - 130; gx < W; gx += 12)
        for (let gy = 8; gy < 90; gy += 12) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

      /* skyline parallax */
      ctx.fillStyle = C.beige;
      const off = (frame * 0.5) % 160;
      for (let bx = -off; bx < W + 160; bx += 160) {
        ctx.fillRect(bx, GROUND - 84, 46, 84);
        ctx.fillRect(bx + 58, GROUND - 58, 36, 58);
        ctx.fillRect(bx + 104, GROUND - 100, 40, 100);
      }
      ctx.fillStyle = "rgba(50,35,26,0.18)";
      for (let bx = -off; bx < W + 160; bx += 160) {
        for (let wy = GROUND - 76; wy < GROUND - 12; wy += 16) {
          ctx.fillRect(bx + 8, wy, 6, 7);
          ctx.fillRect(bx + 112, wy - 8, 6, 7);
        }
      }

      /* clouds */
      ctx.fillStyle = "rgba(50,35,26,0.10)";
      const co = (frame * 0.9) % (W + 120);
      ctx.beginPath();
      ctx.ellipse(W - co + 60, 34, 26, 10, 0, 0, Math.PI * 2);
      ctx.ellipse(W - co + 320, 58, 20, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      /* ground */
      ctx.fillStyle = C.brown;
      ctx.fillRect(0, GROUND, W, H - GROUND);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, GROUND);
      ctx.lineTo(W, GROUND);
      ctx.stroke();
      ctx.strokeStyle = "rgba(251,246,238,0.35)";
      ctx.lineWidth = 2;
      const go = (frame * speed) % 26;
      for (let hx = -go; hx < W; hx += 26) {
        ctx.beginPath();
        ctx.moveTo(hx, H);
        ctx.lineTo(hx + 12, GROUND + 6);
        ctx.stroke();
      }

      obstacles.forEach(drawObstacle);

      coins.forEach((c) => {
        ctx.fillStyle = C.gold;
        star(c.x, c.y, c.r);
        ctx.fill();
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      pops.forEach((p) => {
        ctx.fillStyle = C.pinkDeep;
        ctx.font = "bold 15px 'Space Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(p.txt, p.x, p.y);
      });

      drawPlayer();

      if (state !== "playing") {
        ctx.fillStyle = "rgba(251,246,238,0.92)";
        ctx.fillRect(40, H / 2 - 38, W - 80, 76);
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 3;
        ctx.strokeRect(40, H / 2 - 38, W - 80, 76);
        ctx.fillStyle = C.ink;
        ctx.textAlign = "center";
        if (state === "ready") {
          ctx.font = "30px Bangers, cursive";
          ctx.fillText("DEADLINE DASH", W / 2, H / 2 - 4);
          ctx.font = "12px 'Space Mono', monospace";
          ctx.fillText("CLICK / TAP / SPACE TO START RUNNING", W / 2, H / 2 + 20);
        } else {
          ctx.font = "26px Bangers, cursive";
          ctx.fillStyle = C.pinkDeep;
          ctx.fillText("DEADLINE MISSED!", W / 2, H / 2 - 6);
          ctx.fillStyle = C.ink;
          ctx.font = "12px 'Space Mono', monospace";
          ctx.fillText(`SCORE ${sc} — EXTRA! EXTRA! CLICK TO RETRY`, W / 2, H / 2 + 18);
        }
      }
    };

    const loop = () => {
      if (state === "playing") update();
      else frame++;
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousedown", onPointer);
      canvas.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <figure className="m-0">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="game-frame block w-full cursor-pointer touch-manipulation"
        aria-label="Deadline Dash — playable mini-game. Click or press space to jump over ink bottles and catch stars."
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-2 border-ink bg-paper px-3 py-2 font-mono text-[0.72rem] uppercase tracking-widest">
        <span>Score <b className="text-base text-pinkdeep">{score}</b></span>
        <span>Best <b className="text-base">{best}</b></span>
        <button
          type="button"
          className="border-2 border-ink bg-cream px-2 py-0.5 font-bold"
          onClick={() => setSoundOn((v) => !v)}
          aria-pressed={soundOn}
        >
          {soundOn ? "🔊 Sound on" : "🔇 Sound off"}
        </button>
      </div>
      <figcaption className="byline mt-2 text-brown">
        Fig. 1 — <i>Deadline Dash</i>, an original mini-game, fully playable in situ. Jump the ink bottles,
        grab the stars, make the deadline. Space / ↑ / click.
      </figcaption>
    </figure>
  );
}
