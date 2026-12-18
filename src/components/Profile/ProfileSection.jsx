import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const Hero = styled.section`
  padding: 120px 64px 100px;

  @media (max-width: 860px) {
    padding: 72px 20px 64px;
  }
`;

const Eyebrow = styled.div`
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent-ink);
  letter-spacing: .12em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 40px;

  .live {
    width: 6px;
    height: 6px;
    background: var(--accent);
    border-radius: 50%;
    animation: pulse 1.8s infinite;
  }
`;

const Headline = styled.h1`
  font-family: var(--sans);
  font-weight: 700;
  font-size: clamp(48px, 8vw, 112px);
  line-height: 1.02;
  letter-spacing: -.035em;
  margin: 0 0 32px;
  max-width: 18ch;

  .dim { color: var(--ink-dimmer); }
  .cursor {
    display: inline-block;
    width: .46em;
    height: .1em;
    background: var(--accent);
    vertical-align: .02em;
    margin-left: .08em;
    animation: blink 1.1s steps(1) infinite;
  }
`;

const Sub = styled.p`
  font-family: var(--sans);
  font-size: 20px;
  color: var(--ink-dim);
  max-width: 54ch;
  line-height: 1.6;
  margin: 0;

  b { color: var(--ink); font-weight: 600; }
  a, a b {
    color: var(--accent-ink);
    border-bottom: 1px solid var(--line-2);
    transition: border-color .2s;
  }
  a:hover { border-color: var(--accent); }
`;

const PHRASES = [
  "Thanh Trinh",
  "Thanh",
  "0xthanh",
];

const useTypingHeadline = () => {
  const [text, setText] = useState("");
  const stateRef = useRef({ pi: 0, ci: 0, dir: 1 });

  useEffect(() => {
    let timeout;
    const step = () => {
      const st = stateRef.current;
      const phrase = PHRASES[st.pi];
      st.ci += st.dir;
      setText(phrase.slice(0, st.ci));
      if (st.dir > 0 && st.ci === phrase.length) {
        st.dir = 0;
        timeout = setTimeout(() => {
          st.dir = -1;
          step();
        }, 2400);
        return;
      }
      if (st.dir < 0 && st.ci === 0) {
        st.dir = 1;
        st.pi = (st.pi + 1) % PHRASES.length;
      }
      timeout = setTimeout(step, st.dir > 0 ? 62 : 32);
    };
    step();
    return () => clearTimeout(timeout);
  }, []);
  return text;
};

const ProfileSection = () => {
  const typed = useTypingHeadline();
  return (
    <Hero id="hero">
      <Eyebrow><span className="live" />SWE · COINBASE / BASE</Eyebrow>
      <Headline>
        {typed}<span className="cursor" />
      </Headline>
      <Sub>
        Software engineer building smart contracts &amp; on-chain
        infrastructure on <a href="https://www.base.org/" target="_blank" rel="noopener noreferrer"><b>Base</b></a> at{" "}
        <b>Coinbase</b>.
      </Sub>
    </Hero>
  );
};

export default ProfileSection;
