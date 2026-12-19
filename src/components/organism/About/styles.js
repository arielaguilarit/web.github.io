import styled from "styled-components";

export const Hero = styled.div`
  --canvas: #0b1420;
  --ink: #f4f8fc;
  --muted: #c4d3dd;
  --mint: #89eed9;
  background: radial-gradient(ellipse at 78% 10%, #183c4a, transparent 52%), var(--canvas);
  color: var(--ink);

  .hero-shell {
    width: min(1160px, calc(100% - 48px));
    margin: 0 auto;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: clamp(28px, 5vw, 75px);
    align-items: center;
    min-height: 605px;
    padding: clamp(40px, 6vw, 80px) 0;
  }
  .hero-kicker, .panel-caption {
    color: #acbdcb;
    font: 650 0.74rem/1.5 ui-monospace, monospace;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .hero-identity {
    margin-top: 4px;
    color: var(--muted);
    font-size: 0.96rem;
    font-weight: 700;
  }
  .hero-heading {
    max-width: 15ch;
    margin: 12px 0 16px;
    color: var(--ink);
    font-size: clamp(2.45rem, 5.55vw, 5.25rem);
    font-weight: 800;
    line-height: 1.01;
    letter-spacing: -0.066em;
    text-wrap: balance;
  }
  .hero-lead, .hero-context { color: var(--muted); }
  .hero-lead { font-size: clamp(0.98rem, 1.55vw, 1.13rem); max-width: 49ch; }
  .hero-context { margin-top: 20px; font-size: 0.9rem; max-width: 54ch; }

  :is(a, button):focus-visible {
    outline: 3px solid #ffd3a2;
    outline-offset: 4px;
  }

  @media (max-width: 760px) {
    .hero-shell { width: calc(100% - 32px); }
    .hero-grid {
      grid-template-columns: 1fr;
      gap: 28px;
      min-height: 0;
      padding: 32px 0;
    }
    .hero-heading { margin-bottom: 13px; }
  }
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 18px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 12px;
    color: var(--ink);
    background: #203744;
    border: 1px solid #688493;
    border-radius: 8px;
    font-size: 0.9rem;
    text-decoration: none;
    transition: background-color 160ms ease;
  }
  a:hover { background: #365564; }
  .hero-primary { color: #082821; border-color: var(--mint); background: var(--mint); }
  .hero-primary:hover { background: #b0ffed; }
  @media (max-width: 460px) { .hero-primary { margin-right: 40%; } }
`;

export const DiagramPanel = styled.aside`
  position: relative;
  isolation: isolate;
  padding: clamp(15px, 2vw, 24px);
  border: 1px solid #587e8e;
  border-radius: 18px;
  background:
    radial-gradient(ellipse at 75% 38%, #214654, transparent 70%),
    repeating-linear-gradient(0deg, transparent 0 23px, #36526166 23px 24px),
    repeating-linear-gradient(90deg, #142936 0 23px, #36526166 23px 24px);
  box-shadow: 0 22px 56px #0006;

  &::before {
    content: "";
    position: absolute;
    inset: 0 7% auto 7%;
    height: 2px;
    background: linear-gradient(90deg, var(--mint), transparent 84%);
  }
  #lab-preview-title {
    color: var(--ink);
    font-size: clamp(1.35rem, 2.25vw, 2rem);
    line-height: 1.14;
    margin: 7px 0 16px;
    text-wrap: balance;
  }
  .panel-caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 9px;
    border-bottom: 1px solid #597785;
  }
  .panel-status {
    padding: 3px 7px;
    color: #b4f4ed;
    background: #142b38;
    border: 1px solid #587e8e;
    border-radius: 100px;
    font-size: 0.65rem;
  }
  .diagram { display: block; width: 100%; height: auto; margin-top: 12px; }
  .diagram-mobile { display: none; }
  .diagram text { fill: #edf8ff; font: 700 11px system-ui; }
  .diagram .diagram-number { fill: #afbdc9; font: 700 10px ui-monospace, monospace; }
  .diagram-line { fill: none; stroke: #7fabb2; stroke-width: 1.7; }
  .diagram-box { fill: #152c39; stroke: #638d96; }
  .diagram-review { stroke: #d8af7e; }
  .diagram-signal { fill: var(--mint); opacity: 0; }
  .diagram-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 8px;
    color: var(--mint);
    text-underline-offset: 4px;
    transition: color 160ms ease;
  }
  .diagram-link:hover { color: #c3fff1; }

  @media (max-width: 480px) {
    .diagram { display: none; }
    .diagram-mobile {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin-top: 12px;
      list-style: none;
      counter-reset: lab-stage;
    }
    .diagram-mobile li {
      min-height: 54px;
      padding: 7px 8px;
      border: 1px solid #638d96;
      border-radius: 8px;
      background: #152c39;
      color: var(--ink);
      font-size: 0.84rem;
      font-weight: 700;
      counter-increment: lab-stage;
    }
    .diagram-mobile li:last-child { border-color: #d8af7e; }
    .diagram-mobile li::before {
      display: block;
      content: counter(lab-stage, decimal-leading-zero) / "";
      color: var(--muted);
      font: 650 0.72rem ui-monospace, monospace;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    &:hover .diagram-signal, &:focus-within .diagram-signal {
      animation: web14-trace 720ms ease-out both;
    }
    @keyframes web14-trace {
      0% { opacity: 0; transform: translateX(0); }
      15%, 86% { opacity: 1; }
      100% { opacity: 0; transform: translateX(150px); }
    }
  }
`;

export const ProfileStrip = styled.div`
  display: grid;
  grid-template-columns: minmax(220px, 0.65fr) minmax(0, 1.35fr);
  align-items: center;
  gap: clamp(16px, 4vw, 44px);
  border-top: 1px solid #405d6e;
  padding: 22px 0 42px;

  > img {
    display: block;
    width: 100%;
    max-height: 310px;
    height: auto;
    object-fit: contain;
    border-radius: 12px;
  }

  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;
