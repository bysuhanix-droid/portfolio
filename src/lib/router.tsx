import { useEffect, useState } from "react";

export function getPath(): string {
  const raw = window.location.hash.replace(/^#/, "");
  return raw === "" ? "/" : raw;
}

/** Tiny hash router: every nav item loads a real page. */
export function useRoute(): string {
  const [path, setPath] = useState<string>(getPath());
  useEffect(() => {
    const onChange = () => setPath(getPath());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return path;
}

export function href(path: string): string {
  return `#${path}`;
}
