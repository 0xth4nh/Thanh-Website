import { useEffect, useState } from "react";
import { profile } from "../data";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 2400;

// Types each alias, holds it, deletes it, moves to the next.
// With reduced motion it just shows the full name.
function useTypedName(words) {
  const [state, setState] = useState({ i: 0, n: words[0].length, dir: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[state.i];
    let next, delay;
    if (state.dir === 0) {
      next = { ...state, dir: -1 };
      delay = HOLD_MS;
    } else if (state.dir < 0) {
      next = state.n > 0 ? { ...state, n: state.n - 1 } : { i: (state.i + 1) % words.length, n: 0, dir: 1 };
      delay = DELETE_MS;
    } else {
      next = state.n < word.length ? { ...state, n: state.n + 1 } : { ...state, dir: 0 };
      delay = TYPE_MS;
    }
    const t = setTimeout(() => setState(next), delay);
    return () => clearTimeout(t);
  }, [state, words]);

  return words[state.i].slice(0, state.n);
}

export default function Profile() {
  const typed = useTypedName(profile.aliases);

  return (
    <section className="profile" aria-labelledby="name">
      <div className="label">ADDRESS</div>
      <h1 id="name" className="name" aria-label={profile.name}>
        <span aria-hidden="true">{typed.replace(" ", "\n")}</span>
        <span className="cursor" aria-hidden="true" />
      </h1>
      <div className="address">
        <span>{profile.handle}</span>
        <span className="verified">● verified</span>
      </div>
      <p className="tagline">{profile.tagline}</p>
      <dl className="facts">
        {profile.facts.map(([k, v]) => (
          <div key={k} className="fact">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
