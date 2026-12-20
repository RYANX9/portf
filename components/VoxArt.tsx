import type { CSSProperties } from "react";
import VoxFrame from "@/components/VoxFrame";
import { C, sceneFor, type El, type Paper, type Sticker } from "@/lib/vox-scenes";

const tf = (x: number, y: number, rot = 0) => `translate(${x} ${y}) rotate(${rot})`;

function PaperEl({ e, t }: { e: Paper; t: number }) {
  const cls = [
    e.blink ? `vp-b vp-b${e.blink.n}` : "",
    e.pop !== undefined ? "vp-pop" : "",
    e.anim === "grow" ? "vp-grow" : "",
    e.anim === "scan" ? "vp-scan" : "",
  ].filter(Boolean).join(" ");
  const d = e.blink ? (e.blink.i * t) / e.blink.n : e.pop ?? e.d0 ?? 0;
  const edge = e.edge ?? 3.5;
  const noFill = e.fill === "none";
  return (
    <g className={cls || undefined} style={{ "--d": `${(d % t).toFixed(2)}s` } as CSSProperties}>
      <g className="vp-j" style={{ animationDelay: `${-(e.jit ?? 0).toFixed(2)}s` }}>
        <g transform={tf(e.x, e.y, e.rot)}>
          <path
            d={e.d}
            fill={noFill ? "none" : e.fill}
            stroke={noFill ? C.ink : edge ? C.white : "none"}
            strokeWidth={noFill ? 2.5 : edge * 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            paintOrder="stroke"
            filter={noFill || !edge ? undefined : e.torn ? "url(#vp-torn)" : "url(#vp-sh)"}
          />
          {e.ht && <path d={e.d} fill="url(#vp-ht)" opacity={0.55} />}
        </g>
      </g>
    </g>
  );
}

function StickerEl({ e, t }: { e: Sticker; t: number }) {
  const w = e.text.length * 7.6 + 26;
  return (
    <g transform={tf(e.x, e.y, e.rot)}>
      <g className="vp-pop" style={{ "--d": `${(e.at % t).toFixed(2)}s` } as CSSProperties}>
        <rect x={-w / 2} y={-15} width={w} height={30} rx={8} fill={e.bg ?? C.white} stroke={C.white} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round" filter="url(#vp-sh)" />
        <text x={0} y={4.6} textAnchor="middle" className="vp-sticker-text" fill={e.fg ?? C.ink}>
          {e.text}
        </text>
      </g>
    </g>
  );
}

function render(e: El, i: number, t: number) {
  switch (e.k) {
    case "p":
      return <PaperEl key={i} e={e} t={t} />;
    case "s":
      return <StickerEl key={i} e={e} t={t} />;
    case "m":
      return (
        <path
          key={i}
          d={e.d}
          pathLength={1}
          className="vp-draw"
          fill="none"
          stroke={e.color ?? C.blue}
          strokeWidth={e.w ?? 5}
          strokeLinecap={e.hl ? "butt" : "round"}
          strokeLinejoin="round"
          opacity={e.hl ? 0.85 : 1}
          style={{ "--d": `${(e.at % t).toFixed(2)}s`, mixBlendMode: e.hl ? "multiply" : undefined } as CSSProperties}
        />
      );
    case "t":
      return (
        <text key={i} transform={tf(e.x, e.y, e.rot)} textAnchor={e.anchor ?? "start"} fontSize={e.size ?? 16} fill={e.fill ?? C.ink} className="vp-text">
          {e.text}
        </text>
      );
  }
}

/** A looping Vox-style paper collage for a project: cutouts, stickers and marker strokes. */
export default function VoxArt({ slug }: { slug: string }) {
  const sc = sceneFor(slug);
  if (!sc) return null;
  return <VoxFrame t={sc.t}>{sc.els.map((e, i) => render(e, i, sc.t))}</VoxFrame>;
}
