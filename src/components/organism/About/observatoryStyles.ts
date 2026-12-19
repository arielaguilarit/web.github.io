import styled from "styled-components";

export const ObservatoryPanel = styled.aside`
  position: relative;
  display: grid;
  align-items: start;
  min-width: 0;
  isolation: isolate;
  color: var(--ink);

  .observatory-head, .observatory-console {
    position: relative;
    z-index: 1;
  }
  .observatory-head {
    display: flex;
    align-items: start;
    justify-content: space-between;
    flex-wrap: wrap;
    column-gap: 12px;
    row-gap: 6px;
  }
  #lab-preview-title {
    margin-top: 4px;
    scroll-margin-top: 104px;
    color: var(--ink);
    font-size: clamp(1.18rem, 2.4vw, 1.75rem);
    line-height: 1.15;
    text-wrap: balance;
  }
  .observatory-badge {
    color: #b4f4ed;
    background: #142b38;
    border: 1px solid #587e8e;
    border-radius: 50px;
    padding: 4px 9px;
    font: 650 .67rem/1.45 ui-monospace, monospace;
    letter-spacing: .06em;
    text-transform: uppercase;
  }
  .observatory-visual {
    position: relative;
    display: grid;
    isolation: isolate;
    margin: clamp(6px, 2vw, 20px) -12px -3px;
  }
  .observatory-visual::before {
    position: absolute;
    z-index: -1;
    inset: 6% 5% -4%;
    content: "";
    background: radial-gradient(ellipse at 50% 45%, #21465499, transparent 69%);
  }
  svg { display: block; width: 100%; overflow: hidden; }
  .plane-shadow { fill: #0b1420; stroke: #365564; stroke-width: 2; }
  .plane-border, .plane-edge, .plane-bus, .plane-secondary-bus, .signal-track, .signal-wave {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .plane-border { stroke: #638d96; }
  .plane-edge { stroke: #7fabb2; stroke-width: 1.7; }
  .plane-bus { stroke: #7fabb2; stroke-opacity: .63; stroke-width: 1.7; }
  .plane-secondary-bus { stroke: #638d96; stroke-opacity: .63; stroke-dasharray: 4 6; }
  .plane-node { fill: #7fabb2; }
  .station-light { fill: #214654; opacity: .26; }
  .station-pad { fill: #142b38; stroke: #638d96; }
  .station-side { fill: #152c39; stroke: #638d96; }
  .station-top { fill: #214654; stroke: #7fabb2; stroke-width: 1.4; }
  .station-icon { fill: none; stroke: #b4f4ed; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
  .station-uplink { fill: none; stroke: #7fabb2; stroke-opacity: .65; }
  .station-ping { fill: #142b38; stroke: #7fabb2; opacity: .7; }
  .station[data-review="true"] :is(.station-top,.station-pad,.station-icon,.station-ping) { stroke: #d8af7e; }
  .station[data-active="true"] :is(.station-top,.station-pad,.station-icon,.station-ping) {
    stroke: var(--mint);
    stroke-width: 2.4;
  }
  .station[data-active="true"] .station-light { fill: var(--mint); opacity: .2; }
  .station[data-active="true"] .station-ping { fill: var(--mint); opacity: 1; }
  .signal-track { stroke: url(#observatory-trace); stroke-width: 3; }
  .signal-motion { display: none; }

  .observatory-console {
    border: 1px solid #587e8e;
    border-radius: 14px;
    padding: clamp(9px, 1.6vw, 14px);
    background: linear-gradient(155deg, #203744, #142b38 56%, #152c39);
    box-shadow: 0 17px 28px #0004;
  }
  .console-label {
    margin-bottom: 8px;
    color: var(--muted);
    font: 650 .72rem/1.4 ui-monospace, monospace;
  }
  .observatory-controls {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
    list-style: none;
  }
  .station-control {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    min-height: 50px;
    min-width: 0;
    width: 100%;
    gap: 2px;
    padding: 6px 7px;
    color: var(--ink);
    border: 1px solid #638d96;
    border-radius: 7px;
    background: #142b38;
    text-align: start;
    font-size: .84rem;
    font-weight: 700;
    line-height: 1.13;
    cursor: pointer;
  }
  .station-control:hover { background: #365564; }
  .station-control[aria-pressed="true"] {
    background: #214654;
    border-color: var(--mint);
    box-shadow: inset 0 -3px var(--mint);
  }
  .station-number { color: var(--muted); font: 650 .69rem/1.15 ui-monospace, monospace; }
  .station-status {
    min-height: 3em;
    margin-top: 11px;
    color: var(--muted);
    font-size: .88rem;
  }
  .station-status strong { color: var(--ink); }
  .diagram-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 10px;
    color: var(--mint);
    text-underline-offset: 4px;
  }
  .diagram-link:hover { color: #c3fff1; }

  @media (max-width: 980px) {
    .observatory-controls { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 760px) {
    .observatory-visual { margin-top: 4px; margin-left: -6px; margin-right: -6px; }
    .station-control { min-height: 46px; }
    .station-status { min-height: 4.5em; }
  }
  @media (prefers-reduced-motion: no-preference) {
    .observatory-visual {
      animation: observatory-enter var(--motion-arrival) var(--motion-ease) 80ms both;
    }
    .station-control {
      transition: border-color var(--motion-quick) ease, background-color var(--motion-quick) ease, transform var(--motion-quick) ease;
    }
    .station-cap {
      transition: transform var(--motion-quick) var(--motion-ease);
    }
    .station[data-active="true"] .station-cap {
      transform: translateY(-4px);
    }
    @media (hover: hover) and (pointer: fine) {
      .station-control:hover { transform: translateY(-2px); }
    }
    .station-control:focus-visible { transform: translateY(-1px); }
    .station-control:active { transform: translateY(2px); }
    .station :is(.station-top,.station-pad,.station-icon,.station-ping,.station-light) {
      transition: stroke var(--motion-quick) ease, fill var(--motion-quick) ease, opacity var(--motion-quick) ease;
    }
    .signal-motion { display: inline; }
    .signal-wave {
      stroke: var(--mint);
      stroke-width: 4px;
      stroke-dasharray: 1;
      animation: observatory-sweep 840ms linear both;
    }
    .signal-packet {
      fill: var(--ink);
      stroke: var(--mint);
      stroke-width: 2px;
      animation: observatory-packet 840ms linear both;
    }
    .diagram-link span {
      transition: transform var(--motion-quick) var(--motion-ease);
    }
    .diagram-link:is(:hover, :focus-visible) span { transform: translateX(4px); }
    @media (min-width: 761px) {
      @supports (animation-timeline: view()) {
        .observatory-visual {
          view-timeline-name: --observatory-depth;
          view-timeline-axis: block;
        }
        .observatory-visual svg { overflow: visible; }
        .observatory-visual::before, .plane-depth-back, .plane-depth-front {
          animation: observatory-depth linear both;
          animation-timeline: --observatory-depth;
          animation-range: exit 0% exit 70%;
        }
        .observatory-visual::before { --depth-travel: 16px; }
        .plane-depth-back { --depth-travel: 12px; }
        .plane-depth-front { --depth-travel: -9px; }
        @keyframes observatory-depth {
          from { transform: translateY(0); }
          to { transform: translateY(var(--depth-travel)); }
        }
      }
    }
    @keyframes observatory-enter {
      from { opacity: .65; transform: translateY(16px); }
      to { opacity: 1; transform: none; }
    }
    @keyframes observatory-sweep {
      from { stroke-dashoffset: 1; opacity: .85; }
      72% { opacity: .85; }
      to { stroke-dashoffset: 0; opacity: 0; }
    }
    @keyframes observatory-packet {
      0%, 100% { opacity: 0; }
      10%, 86% { opacity: 1; }
    }
  }
`;
