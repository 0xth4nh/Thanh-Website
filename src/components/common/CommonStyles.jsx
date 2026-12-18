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
  display: grid;
  grid-template-columns: 200px 1fr auto;
  gap: 24px;
  align-items: center;
  padding: 18px 32px;
  border-bottom: 1px solid var(--line);
  font-size: 11px;
  color: var(--ink-dim);
  letter-spacing: .14em;
  text-transform: uppercase;

  .idx {
    color: var(--ink);
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .idx .sq {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--accent);
  }
  .name {
    font-family: var(--sans);
    font-size: 13px;
    letter-spacing: .02em;
    text-transform: none;
    color: var(--ink);
  }
  .meta { color: var(--ink-dim); }
  .idx { white-space: nowrap; }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    padding: 14px 20px;
    gap: 6px;
    .name:empty, .meta { display: none; }
  }
`;

export const SectionTitle = ({ idx, name, meta = "—" }) => (
  <SecHead>
    <div className="idx"><span className="sq" />{idx}</div>
    <div className="name">{name}</div>
    <div className="meta">{meta}</div>
  </SecHead>
);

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
