import Prices from "./Prices";

export default function Header() {
  return (
    <header className="header">
      <a href="#top" className="brand">
        thanh.sh <span className="dim">/ explorer</span>
      </a>
      <Prices />
      <span className="synced">
        <span className="dot pulse" aria-hidden="true" />
        synced
      </span>
    </header>
  );
}
