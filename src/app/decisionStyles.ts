import { createGlobalStyle } from "styled-components";

export const DecisionStyles = createGlobalStyle`
  .decision-space {
    position: absolute;
    z-index: -1;
    inset: 0;
    pointer-events: none;
    overflow: clip;
    isolation: isolate;
  }
  .decision-space::before, .decision-space::after {
    content: "";
    position: absolute;
    inset: -6% -2%;
    pointer-events: none;
  }
  .decision-space::before {
    z-index: 0;
    background:
      radial-gradient(ellipse at 78% 27%, #89eed948 0%, transparent 43%),
      radial-gradient(ellipse at 17% 70%, #115e597a, transparent 54%);
  }
  .decision-space::after {
    z-index: 1;
    opacity: .75;
    background:
      linear-gradient(115deg, transparent 30%, #89eed943 59%, transparent 65%),
      repeating-linear-gradient(151deg, transparent 0 34px, #b4f4ed20 35px, transparent 36px 55px);
    mask-image: radial-gradient(ellipse at 77% 40%, black 11%, transparent 79%);
  }
  .decision-scene-media {
    position: absolute;
    z-index: 0;
    inset: 2px 0 0 auto;
    width: min(51vw, 770px);
    background-size: cover;
    background-position: 58% center;
    opacity: var(--decision-photo-opacity, .47);
    mask-image: linear-gradient(100deg, transparent 5%, #0009 46%, #000 93%);
  }
  [data-cinema-scene="career"] {
    min-height: clamp(420px, 65svh, 580px);
    display: grid;
    align-content: center;
  }
  [data-cinema-scene="lab"] {
    min-height: clamp(385px, 60svh, 530px);
    display: grid;
    align-content: center;
  }
  [data-cinema-scene="lab"] .decision-space::before {
    background:
      radial-gradient(ellipse at 79% 22%, #89eed968, transparent 48%),
      radial-gradient(ellipse at 47% 104%, #115e598f, transparent 53%);
  }
  [data-cinema-scene="lab"] .decision-space::after {
    opacity: .9;
    background:
      linear-gradient(121deg, transparent 35%, #b4f4ed39 58%, transparent 64%),
      repeating-linear-gradient(100deg, transparent 0 51px, #638d964d 52px, transparent 54px);
  }
  [data-cinema-scene] .back { justify-self: start; }
  [data-cinema-scene] > [data-cinema-title] {
    text-shadow: 0 2px 22px #0b1420;
  }
  [data-decision-pointer] {
    position: relative;
    isolation: isolate;
    --decision-x: 0;
    --decision-y: 0;
  }
  .decision-hit-art { display: block; position: relative; z-index: 1; }
  [data-decision-pointer="card"]::after {
    content: "";
    position: absolute;
    z-index: 0;
    inset: 0;
    opacity: 0;
    pointer-events: none;
    border-radius: inherit;
    background:
      radial-gradient(circle at calc(50% + var(--decision-x) * 46%) calc(50% + var(--decision-y) * 43%),
        #89eed9bd, transparent 65%);
    box-shadow: inset 0 1px #7fabb2;
  }
  [data-decision-pointer="card"]:is(:focus-visible, :active)::after { opacity: .6; }
  [data-cinema-content]:has(> [data-decision-shelf]) { padding-top: 26px; }
  [data-decision-shelf] {
    padding: 9px;
    background: linear-gradient(135deg, #183c4a, #101e29);
    border: 1px solid #587e8e;
    border-radius: 15px;
    box-shadow: 0 13px 24px #0b142024;
  }

  .site-masthead .desktop-nav a { position: relative; }
  .site-masthead .desktop-nav a[aria-current="page"] { text-decoration: none; }
  .site-masthead .desktop-nav a[aria-current="page"]::after {
    content: "";
    position: absolute;
    inset: auto 0 3px;
    height: 2px;
    background: linear-gradient(90deg, #0f766e, #89eed9);
    border-radius: 2px;
    pointer-events: none;
  }
  .decision-media-frame { overflow: clip; margin: 0; }
  .decision-media-frame > img { display: block; width: 100%; height: auto; }

  @media (prefers-reduced-motion: no-preference) {
    .site-masthead .desktop-nav a[aria-current="page"]::after {
      transform-origin: left center;
      animation: decision-nav-track 220ms ease-out both;
    }
    @keyframes decision-nav-track { from { transform: scaleX(.1); } to { transform: scaleX(1); } }

    .decision-hit-art {
      transition: transform 180ms cubic-bezier(.2,.76,.3,1);
      transform: translateY(0);
    }
    [data-decision-pointer="card"]::after { transition: opacity 180ms ease; }
    [data-decision-pointer]:focus-visible .decision-hit-art { transform: translateY(-2px); }
    [data-decision-pointer]:active .decision-hit-art { transform: translateY(2px); }

    @media (hover: hover) and (pointer: fine) {
      [data-decision-over][data-decision-pointer="magnet"] .decision-hit-art {
        transform: translate(calc(var(--decision-x) * 6px), calc(var(--decision-y) * 4px));
      }
      [data-decision-over][data-decision-pointer="card"] .decision-hit-art {
        transform: translateY(-2px) perspective(360px)
          rotateX(calc(var(--decision-y) * -4deg)) rotateY(calc(var(--decision-x) * 5deg));
      }
      [data-decision-over][data-decision-pointer="card"]::after { opacity: .75; }
      [data-decision-pointer]:active .decision-hit-art { transform: translateY(2px); }
    }

    @keyframes decision-image-enter {
      0% { clip-path: inset(36% 0 0); transform: translateY(20px); opacity: .9; }
      76% { clip-path: inset(0); }
      100% { clip-path: inset(0); transform: none; opacity: 1; }
    }
    @keyframes decision-stage-media {
      from { clip-path: inset(8% 6% 13% 18% round 14px); }
      to { clip-path: inset(0); }
    }
    [data-cinema-arrival] .decision-scene-media {
      animation: decision-stage-media 340ms cubic-bezier(.22,.68,.23,1) both;
    }

    html[data-career-entry][data-cinema-arrival] [data-cinema-scene="career"] .decision-scene-media {
      animation: career-photo 300ms cubic-bezier(.22,.7,.25,1) 225ms both;
    }
    @keyframes career-photo {
      from { opacity: 0; transform: translateY(9px) scale(1.02); }
      to { opacity: var(--decision-photo-opacity, .47); transform: none; }
    }

    @supports (animation-timeline: view()) {
      .decision-media-frame > img,
      [data-component-rise="media"] {
        animation: decision-image-enter cubic-bezier(.31,.30,.38,.96) both;
        animation-timeline: view(block);
        animation-range: cover 2% cover 44%;
      }
      [data-component-rise="highlight"] {
        animation: decision-highlight-enter cubic-bezier(.24,.66,.25,1) both;
        animation-timeline: view(block);
        animation-range: cover 2% cover 31%;
      }
      @keyframes decision-highlight-enter {
        0% { clip-path: inset(32% -4px 0); transform: translateY(19px); opacity: .94; }
        62% { clip-path: inset(0 -4px); }
        100% { clip-path: inset(0 -4px); transform: none; opacity: 1; }
      }
      [data-cinema-scene], .cinema-home { view-timeline-name: --decision-scene; }
      .decision-space::before, .decision-space::after, .decision-scene-media {
        animation: decision-depth linear both;
        animation-timeline: --decision-scene;
        animation-range: exit 0% exit 70%;
      }
      .decision-space::before { --decision-z: 8px; }
      .decision-space::after { --decision-z: 30px; }
      .decision-scene-media { --decision-z: -20px; }
      @media (max-width: 760px) {
        .decision-space::before { --decision-z: 5px; }
        .decision-space::after { --decision-z: 16px; }
        .decision-scene-media { --decision-z: -11px; }
      }
      [data-cinema-arrival] .decision-scene-media { animation: decision-stage-media 340ms cubic-bezier(.22,.68,.23,1) both; }

      @keyframes decision-depth {
        from { transform: translateY(0); }
        to { transform: translateY(var(--decision-z)); }
      }
    }
  }

  /* Informative cards remain visibly readable from their first frame.
     Cards with actions never move their link geometry while revealing. */
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) and (animation-range: entry 0% entry 70%) {
      [data-card-reveal] {
        --card-enter-from: 0%;
        --card-enter-to: 58%;
        view-timeline-name: --card-entry;
        animation: decision-card-appear ease-out both;
        animation-timeline: view(block);
        animation-range: entry var(--card-enter-from) entry var(--card-enter-to);
      }
      :is(li, article)[data-card-reveal]:nth-child(even),
      li:nth-child(even) > article[data-card-reveal] {
        --card-enter-from: 13%;
        --card-enter-to: 72%;
      }
      [data-card-reveal="info"] { position: relative; }
      [data-card-reveal="action"] { animation-name: decision-card-static-reveal; }
      [data-card-reveal="info"]::before {
        content: "";
        position: absolute;
        inset: 0 8% auto;
        height: 3px;
        border-radius: 3px;
        pointer-events: none;
        background: linear-gradient(90deg, #0f766e, #89eed9 52%, transparent);
        transform-origin: left;
        opacity: 0;
        animation: decision-card-edge linear both;
        animation-timeline: --card-entry;
        animation-range: cover 4% cover 53%;
      }
      @keyframes decision-card-edge {
        0% { opacity: .64; transform: scaleX(.08); }
        60% { opacity: .95; transform: scaleX(.87); }
        82% { opacity: .87; }
        100% { opacity: 0; transform: scaleX(1); }
      }
      [data-card-reveal]:focus-within { animation: none; }
      @keyframes decision-card-appear {
        0% { clip-path: inset(21% -14px -18px); opacity: .92; transform: translateY(24px); }
        72% { clip-path: inset(0 -14px -18px); }
        100% { clip-path: inset(0 -14px -18px); opacity: 1; transform: none; }
      }
      @keyframes decision-card-static-reveal {
        from { opacity: .92; }
        to { opacity: 1; }
      }
    }
  }

  [data-decision-pointer="card"]:is(:focus-visible, :active) {
    outline: 2px solid #0f766e;
    outline-offset: 3px;
  }
  [data-decision-pointer="card"]:active::after {
    opacity: 1;
    box-shadow: inset 0 -3px #0f766e, inset 0 0 0 1px #0f766e;
  }
  [data-decision-shelf] [data-decision-pointer="card"]:is(:focus-visible, :active) {
    outline-color: #89eed9;
  }
  @media (max-width: 760px) {
    .decision-scene-media { width: 74%; --decision-photo-opacity: .26; }
    [data-cinema-scene="career"], [data-cinema-scene="lab"] { min-height: 0; }
    .decision-space::after { opacity: .53; }
  }
`;
