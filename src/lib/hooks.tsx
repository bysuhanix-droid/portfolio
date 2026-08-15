import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

/* ---------- scroll reveal ---------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const mergedStyle: CSSProperties = { ...style, ...(delay ? { transitionDelay: `${delay}ms` } : {}) };
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={mergedStyle}>
      {children}
    </Tag>
  );
}

/* ---------- typewriter ---------- */
export function useTypewriter(text: string, speed = 70): string {
  const [out, setOut] = useState(text);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setOut(text);
      return;
    }
    setOut("");
    let i = 0;
    let t: number;
    const tick = () => {
      i += 1;
      setOut(text.slice(0, i));
      if (i < text.length) t = window.setTimeout(tick, speed);
    };
    t = window.setTimeout(tick, 350);
    return () => window.clearTimeout(t);
  }, [text, speed]);
  return out;
}

/* ---------- count up when visible ---------- */
export function useCountUp(target: number, durationMs = 900) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (reduced) {
            setValue(target);
            return;
          }
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / durationMs);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, durationMs]);
  return { ref, value };
}

/* ---------- button ripple ---------- */
export function useRipple<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (ev: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const circle = document.createElement("span");
      circle.className = "ripple";
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${ev.clientX - rect.left - size / 2}px`;
      circle.style.top = `${ev.clientY - rect.top - size / 2}px`;
      el.appendChild(circle);
      window.setTimeout(() => circle.remove(), 650);
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, []);
  return ref;
}
