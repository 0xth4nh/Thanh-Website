import { useEffect, useState } from "react";
import Header from "./components/Header";
import Profile from "./components/Profile";
import Transactions from "./components/Transactions";
import Footer from "./components/Footer";

// Desktop load sequence: the profile grid builds, then the past roles land
// in the table one by one, then the rest of the page fades in.
// Phones (the table starts below the fold) and reduced motion skip it.
const GRID_MS = 1400;

const wantsIntro = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)").matches;

export default function App() {
  const [intro] = useState(wantsIntro);
  const [phase, setPhase] = useState(intro ? "grid" : "site");

  useEffect(() => {
    if (phase !== "grid") return;
    const t = setTimeout(() => setPhase("txs"), GRID_MS);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div id="top" className={`page phase-${phase}`}>
      <Header />
      <main className="main">
        <Profile active={phase === "site"} />
        <Transactions
          sequenced={intro}
          start={phase !== "grid"}
          onDone={() => setPhase("site")}
        />
      </main>
      <Footer />
    </div>
  );
}
