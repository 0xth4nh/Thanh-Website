import React from "react";
import styled, { keyframes } from "styled-components";

const morph = keyframes`
  from { border-radius: 50%; transform: translate(0, 0) scale(1); }
  to { border-radius: 40% 60% 55% 45% / 55% 40% 60% 45%; transform: translate(40px, -30px) scale(1.12); }
`;

const PageBackground = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  background: var(--bg);
`;

const Blob = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: ${(p) => p.$o};
  background: ${(p) => p.$c};
  width: ${(p) => p.$s};
  height: ${(p) => p.$s};
  animation: ${morph} ${(p) => p.$d}s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

const AnimatedBackground = () => (
  <PageBackground aria-hidden="true">
    <Blob $c="#3b82f6" $s="44vw" $o={0.5} $d={18} style={{ left: "-12vw", top: "-14vh" }} />
    <Blob $c="#22d3ee" $s="36vw" $o={0.5} $d={22} style={{ right: "-8vw", top: "10vh" }} />
    <Blob $c="#a5b4fc" $s="40vw" $o={0.42} $d={26} style={{ left: "30vw", top: "58vh" }} />
    <Blob $c="#60a5fa" $s="30vw" $o={0.38} $d={20} style={{ right: "-6vw", bottom: "-12vh" }} />
  </PageBackground>
);

export default AnimatedBackground;
