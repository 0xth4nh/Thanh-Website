// GET /api/prices -> { ETH: {price, change}, BTC: {price, change} }
// change = % move over the last 24h, from Coinbase Exchange.
// Cached at the edge for 60s so visitors don't hit the upstream APIs.

const UA = { "User-Agent": "thanh.sh price ticker" };

async function crypto(pair) {
  const r = await fetch(`https://api.exchange.coinbase.com/products/${pair}/stats`, { headers: UA });
  if (!r.ok) throw new Error(`${pair} ${r.status}`);
  const { open, last } = await r.json();
  const price = Number(last);
  return { price, change: ((price - Number(open)) / Number(open)) * 100 };
}

export default async function handler(req, res) {
  const [eth, btc] = await Promise.allSettled([crypto("ETH-USD"), crypto("BTC-USD")]);
  const pick = (p) => (p.status === "fulfilled" ? p.value : null);
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
  res.status(200).json({ ETH: pick(eth), BTC: pick(btc) });
}
