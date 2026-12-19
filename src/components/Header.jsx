export default function Header() {
  return (
    <header className="header">
      <a href="#top" className="brand">
        thanh.sh <span className="dim">/ explorer</span>
      </a>
      <span className="synced">
        <span className="dot pulse" aria-hidden="true" />
        synced
      </span>
      <nav className="nav" aria-label="Sections">
        <a href="#top" className="nav-active">overview</a>
        <a href="#txs">txs</a>
        <a href="#contact">contact</a>
      </nav>
    </header>
  );
}
