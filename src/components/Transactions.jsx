import { useEffect, useRef, useState } from "react";
import { experience } from "../data";

const STEP_MS = 500;
const LAST = experience.length - 1;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Once the table is on screen, replay the history oldest → newest: each role
// lands as "pending" and confirms half a second later as the next one lands.
// The current role (first in the list) stays pending.
// sequenced: the page drives the start (desktop load sequence).
// Otherwise the replay starts once the table scrolls into view (phones).
function useReplay(ref, { sequenced, start, onDone }) {
  const [inView, setInView] = useState(() => reducedMotion());
  const [step, setStep] = useState(() => (reducedMotion() ? LAST : 0));
  const started = sequenced ? start : inView;

  useEffect(() => {
    if (sequenced || inView || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [sequenced, inView, ref]);

  useEffect(() => {
    if (!started) return;
    if (step >= LAST) {
      const t = setTimeout(() => onDone?.(), STEP_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [started, step, onDone]);

  return started ? step : -1;
}

// Tiny isometric cubes stacking up: the "pending" block being built.
// 2x2 base, then one on top, listed back-to-front so they overlap correctly.
const CUBES = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [1, 1, 1]].map(([ix, iy, iz]) => [
  7 + (ix - iy) * 4,
  6 + (ix + iy) * 2.3 - iz * 4.4,
]);

function Building() {
  return (
    <svg className="building" viewBox="0 0 22 22" width="16" height="16" aria-hidden="true">
      {CUBES.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="cube" style={{ animationDelay: `${i * 0.22}s` }}>
            <polygon points="4,0 8,2.3 4,4.6 0,2.3" className="cube-top" />
            <polygon points="0,2.3 4,4.6 4,9 0,6.7" className="cube-left" />
            <polygon points="8,2.3 4,4.6 4,9 8,6.7" className="cube-right" />
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function Transactions({ sequenced = false, start = true, onDone }) {
  const listRef = useRef(null);
  const step = useReplay(listRef, { sequenced, start, onDone });

  return (
    <section id="txs" className="txs" aria-labelledby="txs-title">
      <div className="txs-head">
        <h2 id="txs-title">
          Transactions <span className="dim mono small">{experience.length} total · newest first</span>
        </h2>
      </div>
      <div className="tx-cols mono" aria-hidden="true">
        <span>TX</span><span>BLOCK</span><span>TO</span><span>METHOD</span><span className="right">STATUS</span>
      </div>
      <ol className="tx-list" ref={listRef}>
        {experience.map((tx, i) => {
          const order = LAST - i; // 0 = oldest
          const shown = order <= step;
          const current = i === 0;
          const pending = current || order === step;
          const status = pending ? "pending" : order === 0 ? "genesis" : "success";
          const label = `${tx.company}, ${tx.role}, ${tx.date}${current ? ", current" : ""}`;
          return (
            <li key={tx.hash} className={`tx ${shown ? "is-shown" : ""}`} aria-hidden={!shown}>
              <a href={tx.url} target="_blank" rel="noopener noreferrer" tabIndex={shown ? 0 : -1} aria-label={label}>
                <span className="mono dim hash">{tx.hash}</span>
                <span className="mono date">{tx.date}</span>
                <span className="company">
                  {tx.logo ? (
                    <img className="logo" src={tx.logo} alt="" width="22" height="22" loading="lazy" />
                  ) : (
                    <span className="logo logo-fallback" aria-hidden="true">{tx.company[0]}</span>
                  )}
                  <span className="company-name">{tx.company}</span>
                </span>
                <span className="role">{tx.role}</span>
                <span className={`status mono is-${status}`}>
                  {pending ? <Building /> : <span className="check" aria-hidden="true">✓</span>}
                  {status}
                </span>
                {current && shown && <span className="scan" aria-hidden="true" />}
                {!pending && shown && (
                  <span className="lane" aria-hidden="true" style={{ "--d": `${((i * 2.3) % 9).toFixed(1)}s` }} />
                )}
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
