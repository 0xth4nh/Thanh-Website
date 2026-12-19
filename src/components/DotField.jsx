import { useEffect, useRef, useState } from "react";

// Where the "confirming" dots flash, as % of the column (x, y).
const PINGS = [
  [8, 14], [72, 9], [34, 38], [86, 52], [18, 66], [58, 74], [90, 88], [40, 92],
];
const RING_MS = 1400;

// Dot-grid background for the profile column.
// - A few dots flash blue now and then, like transactions confirming.
// - Desktop only: dots light up around the cursor, and a click sends a
//   ring outward ("broadcast"). Touch screens and reduced motion get the
//   still grid.
export default function DotField() {
  const ref = useRef(null);
  const [rings, setRings] = useState([]);

  useEffect(() => {
    const field = ref.current;
    const host = field?.parentElement;
    if (!host) return;
    const interactive = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches;
    if (!interactive) return;

    const pos = (e) => {
      const r = field.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e) => {
      const [x, y] = pos(e);
      field.style.setProperty("--mx", `${x}px`);
      field.style.setProperty("--my", `${y}px`);
      field.classList.add("is-lit");
    };
    const onLeave = () => field.classList.remove("is-lit");
    const onClick = (e) => {
      if (e.target.closest("a, button")) return;
      const [x, y] = pos(e);
      const id = performance.now();
      setRings((rs) => [...rs.slice(-4), { id, x, y }]);
      setTimeout(() => setRings((rs) => rs.filter((r) => r.id !== id)), RING_MS);
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={ref} className="dotfield" aria-hidden="true">
      <div className="dots" />
      <div className="dots dots-lit" />
      {PINGS.map(([x, y], i) => (
        <span key={i} className="ping" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.83).toFixed(2)}s` }} />
      ))}
      {rings.map((r) => (
        <span key={r.id} className="ring" style={{ left: r.x, top: r.y }} />
      ))}
    </div>
  );
}
