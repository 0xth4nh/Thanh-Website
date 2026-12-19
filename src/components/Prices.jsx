import { useEffect, useState } from "react";

const SYMBOLS = ["ETH", "BTC"];
const REFRESH_MS = 60_000;

const fmt = (n) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: n >= 1000 ? 0 : 2, minimumFractionDigits: n >= 1000 ? 0 : 2 });

// Live ETH / BTC from /api/prices (a Vercel function).
// Renders nothing until the first successful fetch, and hides any symbol
// whose source is down.
export default function Prices() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/prices")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => alive && d && setData(d))
        .catch(() => {});
    load();
    const t = setInterval(load, REFRESH_MS);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  const items = data ? SYMBOLS.filter((s) => data[s] && typeof data[s].price === "number") : [];
  // Keep the slot (and the header height) while loading or if the feed is down.
  if (!items.length) return <span className="prices" aria-hidden="true" />;

  return (
    <ul className="prices" aria-label="Prices">
      {items.map((s) => {
        const { price, change } = data[s];
        const up = change >= 0;
        return (
          <li key={s}>
            <span className="dim">{s}</span> {fmt(price)}
            {typeof change === "number" && (
              <span className={up ? "up" : "down"}>
                {" "}
                {up ? "▲" : "▼"}
                {Math.abs(change).toFixed(1)}%
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
