import { useEffect, useRef, useState } from "react";

const CELL = 24;
const HIT_MS = 1300;
const INTRO_MS = 2600;

// Fine grid behind the profile column.
// - On load, tiles build up in a diagonal sweep from the bottom-left.
// - Desktop: tiles under the cursor light up green and fade, with a softer
//   glow on their neighbours.
// Touch screens get the still grid; reduced motion gets no animation.
export default function GridField() {
  const ref = useRef(null);
  const [intro, setIntro] = useState(null); // [{ x, y, d }]
  const [hits, setHits] = useState([]); // [{ id, x, y, strong }]

  useEffect(() => {
    const field = ref.current;
    const host = field?.parentElement;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Build sweep.
    const { width, height } = field.getBoundingClientRect();
    const cols = Math.ceil(width / CELL);
    const rows = Math.ceil(height / CELL);
    const tiles = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        tiles.push({ x: c * CELL, y: r * CELL, d: (c + (rows - 1 - r)) * 0.022 + Math.random() * 0.12 });
    setIntro(tiles);
    const introTimer = setTimeout(() => setIntro(null), INTRO_MS + rows * 30);

    // Cursor glow (mouse/trackpad only).
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => clearTimeout(introTimer);
    let last = "";
    let id = 0;
    const onMove = (e) => {
      const rect = field.getBoundingClientRect();
      const c = Math.floor((e.clientX - rect.left) / CELL);
      const r = Math.floor((e.clientY - rect.top) / CELL);
      const key = `${c},${r}`;
      if (key === last) return;
      last = key;
      const now = [[0, 0, true], [1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy, strong]) => ({
        id: ++id,
        x: (c + dx) * CELL,
        y: (r + dy) * CELL,
        strong: !!strong,
      }));
      setHits((hs) => [...hs.slice(-80), ...now]);
    };
    const onLeave = () => (last = "");
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(introTimer);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const done = (hid) => setHits((hs) => hs.filter((h) => h.id !== hid));

  return (
    <div ref={ref} className="gridfield" aria-hidden="true">
      {intro?.map((t, i) => (
        <span key={`i${i}`} className="tile tile-intro" style={{ left: t.x, top: t.y, animationDelay: `${t.d.toFixed(3)}s` }} />
      ))}
      {hits.map((h) => (
        <span
          key={h.id}
          className={`tile ${h.strong ? "tile-hit" : "tile-near"}`}
          style={{ left: h.x, top: h.y, animationDuration: `${h.strong ? HIT_MS : HIT_MS - 200}ms` }}
          onAnimationEnd={() => done(h.id)}
        />
      ))}
    </div>
  );
}
