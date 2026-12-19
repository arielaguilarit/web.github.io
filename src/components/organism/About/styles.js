import styled from "styled-components";

export const Hero = styled.div`
  --ink: #f4f8fc;
  --muted: #c4d3dd;
  --mint: #89eed9;
  --copy-entry: 10px;
  --motion-quick: 180ms;
  --motion-arrival: 640ms;
  --motion-ease: cubic-bezier(.17,.67,.3,1);
  position: relative;
  isolation: isolate;
  background:
    radial-gradient(ellipse at 74% 27%, #183c4a, transparent 57%),
    linear-gradient(145deg, #0b1420 28%, #142936 67%, #0b1420 94%);
  &::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    content: "";
    background-image:
      radial-gradient(circle, #7fabb2 1px, transparent 1.3px),
      linear-gradient(0deg, transparent 31px, #36526166 32px),
      linear-gradient(90deg, transparent 31px, #36526166 32px);
    background-size: 32px 32px;
    mask-image: radial-gradient(ellipse at 72% 38%, #000 10%, transparent 75%);
    opacity: .24;
  }
  color: var(--ink);

  .hero-shell {
    width: min(1280px, calc(100% - 64px));
    margin: 0 auto;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, .91fr) minmax(0, 1.09fr);
    grid-template-areas: "copy observatory" "context observatory";
    grid-template-rows: auto 1fr;
    column-gap: clamp(36px, 5vw, 90px);
    row-gap: 18px;
    align-items: start;
    min-height: 628px;
    padding: clamp(46px, 6vw, 91px) 0 clamp(42px, 6vw, 74px);
  }
  .hero-copy { grid-area: copy; align-self: end; }
  .hero-grid > aside { grid-area: observatory; align-self: center; }
  .hero-grid .hero-context { grid-area: context; align-self: start; }
  .hero-kicker {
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
    margin: 14px 0 20px;
    color: var(--ink);
    font-size: clamp(2.55rem, 5.55vw, 5.7rem);
    font-weight: 800;
    line-height: 1.01;
    letter-spacing: -0.066em;
    text-wrap: balance;
  }
  .hero-lead, .hero-context { color: var(--muted); }
  .hero-lead { font-size: clamp(0.98rem, 1.55vw, 1.13rem); max-width: 49ch; }
  .hero-context { font-size: 0.9rem; max-width: 54ch; }

  :is(a, button):focus-visible {
    outline: 3px solid #ffd3a2;
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: no-preference) {
    .hero-copy {
      animation: observatory-copy var(--motion-arrival) var(--motion-ease) both;
    }
    @keyframes observatory-copy {
      from { opacity: .84; transform: translateY(var(--copy-entry)); }
      to { opacity: 1; transform: none; }
    }
  }
  @media (max-width: 760px) {
    .hero-shell { width: calc(100% - 32px); }
    .hero-grid {
      grid-template-columns: 1fr;
      grid-template-areas: "copy" "observatory" "context";
      gap: 28px;
      min-height: 0;
      padding: 32px 0;
    }
    .hero-heading { margin-bottom: 13px; }
  }
  @media (max-width: 360px) {
    --copy-entry: 0px;
    .hero-grid { padding-block-start: 22px; }
    .hero-copy { display: flex; flex-direction: column; align-items: flex-start; }
    .hero-heading { font-size: 2.22rem; margin-block: 10px 8px; }
    .hero-lead { order: 1; margin-top: 12px; }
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
  @media (prefers-reduced-motion: no-preference) {
    a span { transition: transform var(--motion-quick) var(--motion-ease); }
    a:is(:hover, :focus-visible) span { transform: translateX(4px); }
  }
  .observe-mobile { display: none; }
  @media (max-width: 760px) {
    .observe-mobile { display: inline-flex; }
  }
  @media (max-width: 460px) {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 7px;
    margin-top: 12px;
    a:not(.hero-primary):not(.observe-mobile) { grid-column: 1 / -1; justify-self: start; }
    :is(.hero-primary, .observe-mobile) {
      min-width: 0;
      justify-content: center;
      white-space: nowrap;
      padding-inline: 4px;
      gap: 4px;
      font-size: .81rem;
    }
    .observe-mobile {
      min-height: 44px;
      padding-block: 0;
      color: var(--mint);
      background: transparent;
      border-color: transparent;
      text-decoration: underline;
      text-underline-offset: 4px;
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
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      > img {
        animation: observatory-profile var(--motion-arrival) linear both;
        animation-timeline: view();
        animation-range: entry 0% entry 87%;
      }
      @keyframes observatory-profile {
        from { opacity: .82; transform: translateY(12px); }
        to { opacity: 1; transform: none; }
      }
    }
  }
`;
