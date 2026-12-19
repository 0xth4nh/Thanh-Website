import { email, links } from "../data";

export default function Footer() {
  return (
    <footer id="contact" className="footer mono">
      <a href={`mailto:${email}`}>{email}</a>
      <span className="links">
        {links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        ))}
      </span>
    </footer>
  );
}
