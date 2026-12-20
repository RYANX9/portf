"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** The SVG shell. It pauses the loop while the tile is off screen, so twelve scenes stay cheap. */
export default function VoxFrame({ t, children }: { t: number; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => el.toggleAttribute("data-off", !e.isIntersecting),
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className="vox"
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
      style={{ "--t": `${t}s` } as CSSProperties}
    >
      {children}
    </svg>
  );
}
