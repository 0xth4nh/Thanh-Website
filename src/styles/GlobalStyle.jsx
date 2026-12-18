import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #f8fbff;
    --bg-1: rgba(37, 99, 235, .05);
    --panel: rgba(255, 255, 255, .72);
    --panel-edge: rgba(255, 255, 255, .95);
    --line: #dce6f5;
    --line-2: #c3d3ec;
    --ink: #0f172a;
    --ink-dim: #475569;
    --ink-dimmer: #5b6b82;
    --accent: #2563eb;
    --accent-ink: #1d4ed8;
    --mono: "JetBrains Mono", ui-monospace, Menlo, monospace;
    --sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html, body {
    background: var(--bg);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 14px;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }

  a { text-decoration: none; color: inherit; }

  ::selection { background: var(--accent); color: #fff; }

  #root {
    max-width: 100%;
    margin: 0;
    padding: 0;
    text-align: left;
  }

  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
  @keyframes blink { 50% { opacity: 0; } }
`;

export default GlobalStyle;
