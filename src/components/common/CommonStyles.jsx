import React from "react";
import styled from "styled-components";

export const Block = styled.section`
  position: relative;
  margin: 0 32px 28px;
  background: var(--panel);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--panel-edge);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(37, 99, 235, .06);

  @media (max-width: 860px) {
    margin: 0 12px 20px;
    border-radius: 22px;
  }
`;

const SecHead = styled.div`
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 26px 32px 22px;
  border-bottom: 1px solid var(--line);

  .num {
    font-size: 13px;
    font-weight: 600;
    color: var(--accent);
    font-variant-numeric: tabular-nums;
  }
  h2 {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -.02em;
    color: var(--ink);
  }
  .meta {
    margin-left: auto;
    font-size: 13px;
    color: var(--ink-dim);
  }

  @media (max-width: 860px) {
    padding: 20px 20px 16px;
    h2 { font-size: 21px; }
  }
`;

// Accepts the old "§01 / ABOUT" form and renders "01  About".
export const SectionTitle = ({ idx, meta }) => {
  const [rawNum, rawName = ""] = idx.split("/").map((x) => x.trim());
  const num = rawNum.replace("§", "");
  const name = rawName.charAt(0) + rawName.slice(1).toLowerCase();
  return (
    <SecHead>
      <span className="num">{num}</span>
      <h2>{name}</h2>
      {meta && <span className="meta">{meta.charAt(0) + meta.slice(1).toLowerCase()}</span>}
    </SecHead>
  );
};

export const StyledLink = styled.a`
  color: var(--ink);
  font-weight: 500;
  border-bottom: 1px solid var(--line-2);
  transition: border-color .2s;
  margin: 0 2px;

  &:hover { border-color: var(--ink); }
`;

export const StyledSpan = styled.span`
  color: var(--ink);
  font-weight: 500;
  border-bottom: 1px dashed var(--line-2);
  margin: 0 2px;
`;
