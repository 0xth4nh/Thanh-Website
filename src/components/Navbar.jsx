import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import { WRITING_ENABLED } from "../data/blogData";

const NavWrap = styled.nav`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 18px 64px;
  font-size: 14px;
  position: sticky;
  top: 0;
  z-index: 19;
  background: rgba(248, 251, 255, 0.6);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  @media (max-width: 860px) {
    grid-template-columns: 1fr auto;
    padding: 14px 20px;
  }
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);

  b {
    letter-spacing: .06em;
    font-weight: 500;
  }
`;

const Links = styled.div`
  display: flex;
  gap: 6px;
  justify-self: center;

  a {
    color: var(--accent-ink);
    padding: 10px 16px;
    border-radius: 14px;
    transition: background .15s, color .15s;
  }
  a:hover { background: var(--bg-1); }
  a.active { background: rgba(255, 255, 255, .85); color: var(--ink); }

  @media (max-width: 860px) { display: none; }
`;

const Meta = styled.div`
  justify-self: end;
  color: var(--ink-dim);
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 10px;

  .dot {
    width: 6px;
    height: 6px;
    background: var(--accent);
    border-radius: 50%;
    animation: pulse 1.8s infinite;
  }

  @media (max-width: 860px) { display: none; }
`;

const NAV_IDS = WRITING_ENABLED
  ? ["about", "work", "writing", "contact"]
  : ["about", "work", "contact"];

const useScrollSpy = () => {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 160;
      let cur = "about";
      NAV_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
};

const Navbar = () => {
  const active = useScrollSpy();
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  return (
    <NavWrap>
      <Brand to="/"><b>THANH.SH</b></Brand>
      <Links>
        {onHome ? (
          NAV_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
            >
              {id}
            </a>
          ))
        ) : (
          <>
            <Link to="/">home</Link>
            <Link to="/blog" className="active">blog</Link>
          </>
        )}
      </Links>
      <Meta>
        <span className="dot" />
        <span>available</span>
      </Meta>
    </NavWrap>
  );
};

export default Navbar;
