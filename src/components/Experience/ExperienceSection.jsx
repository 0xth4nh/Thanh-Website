import React from "react";
import styled from "styled-components";
import { Block, SectionTitle } from "../common/CommonStyles";

const Job = styled.a`
  display: grid;
  grid-template-columns: 160px 1fr 24px;
  gap: 24px;
  align-items: center;
  padding: 22px 32px;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  transition: background .2s;

  &:last-child { border-bottom: 0; }
  &:hover { background: var(--bg-1); }
  &:hover .arr { transform: translateX(4px); color: var(--accent); }

  .when {
    font-size: 11px;
    color: var(--ink-dim);
    letter-spacing: .04em;
  }
  .core h3 {
    font-family: var(--sans);
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -.01em;
    margin: 0 0 2px;
  }
  .core .role {
    font-family: var(--sans);
    font-size: 14px;
    color: var(--ink-dim);
  }
  .now {
    display: inline-block;
    margin-left: 10px;
    vertical-align: 3px;
    font-family: var(--mono);
    font-weight: 500;
    padding: 3px 8px;
    font-size: 9.5px;
    border-radius: 6px;
    background: var(--accent);
    color: #fff;
    letter-spacing: .1em;
  }
  .arr {
    color: var(--accent-ink);
    justify-self: end;
    transition: transform .18s, color .18s;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr auto;
    gap: 4px 12px;
    padding: 18px 20px;
    .when { grid-column: 1 / -1; }
    .arr { display: none; }
  }
`;

const experiences = [
  {
    company: "Base",
    url: "https://www.base.org/",
    role: "SWE, Smart Contract Engineer",
    date: "2026",
    now: true,
  },
  {
    company: "College.xyz",
    url: "https://college.xyz/",
    role: "Technical Lead",
    date: "2025 – 2026",
  },
  {
    company: "Base",
    url: "https://www.base.org/",
    role: "Software Engineer Intern · Protocol",
    date: "2025 · SUMMER",
  },
  {
    company: "Infinifi",
    url: "https://infinifi.xyz/",
    role: "Blockchain Developer Intern",
    date: "2025 · SPRING",
  },
  {
    company: "Cambrian Network",
    url: "https://www.cambrian.org/",
    role: "Blockchain Developer Intern",
    date: "2024 · FALL",
  },
  {
    company: "Semiotic Labs",
    url: "https://semiotic.ai/",
    role: "Blockchain Developer Intern",
    date: "2024 · FALL",
  },
  {
    company: "Revest Finance",
    url: "https://revestlabs.com/",
    role: "Blockchain Developer Intern",
    date: "2024 · SUMMER",
  },
  {
    company: "Revest Finance",
    url: "https://revestlabs.com/",
    role: "Blockchain Developer Intern",
    date: "2023 · SUMMER",
  },
];

const ExperienceSection = () => (
  <Block id="work">
    <SectionTitle idx="§02 / EXPERIENCE" />
    <div>
      {experiences.map((exp, i) => (
        <Job key={i} href={exp.url} target="_blank" rel="noopener noreferrer">
          <div className="when">{exp.date}</div>
          <div className="core">
            <h3>{exp.company}{exp.now && <span className="now">NOW</span>}</h3>
            <div className="role">{exp.role}</div>
          </div>
          <span className="arr" aria-hidden="true">→</span>
        </Job>
      ))}
    </div>
  </Block>
);

export default ExperienceSection;
