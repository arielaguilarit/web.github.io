import { createGlobalStyle } from "styled-components";

export const CinemaStyles = createGlobalStyle`
  [data-cinema-scene] {
    position: relative;
    isolation: isolate;
    overflow: clip;
    background: linear-gradient(150deg, #0b1420 0%, #183c4a 72%, #115e59 136%);
    border-bottom: 1px solid #587e8e;
  }
  [data-cinema-scene]::before,
  .cinema-home::after {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0;
    pointer-events: none;
  }
  [data-cinema-scene]::before {
    background:
      radial-gradient(ellipse at 85% 18%, #89eed955 0%, transparent 47%),
      linear-gradient(126deg, transparent 43%, #89eed922 67%, transparent 73%),
      repeating-linear-gradient(146deg, transparent 0 31px, #638d9627 32px, transparent 33px);
  }
  [data-cinema-scene="lab"]::before {
    background:
      radial-gradient(ellipse at 73% 16%, #89eed955, transparent 44%),
      repeating-linear-gradient(90deg, transparent 0 42px, #638d9627 43px, transparent 44px),
      repeating-linear-gradient(0deg, transparent 0 42px, #638d9627 43px, transparent 44px);
  }
  [data-cinema-scene]::after {
    content: "";
    position: absolute;
    inset: auto 0 0;
    height: 2px;
    background: linear-gradient(90deg, #0f766e 0%, #89eed9 36%, #587e8e 66%, transparent 88%);
    pointer-events: none;
  }
  .cinema-home::after {
    background:
      radial-gradient(ellipse at 14% 27%, #115e5963, transparent 44%),
      radial-gradient(ellipse at 30% 8%, #89eed92b, transparent 30%),
      linear-gradient(129deg, transparent 26%, #89eed91c 47%, transparent 51%);
    clip-path: inset(0);
  }

  [data-cinema-scroll="home"] > section:not(:first-child) {
    position: relative;
    isolation: isolate;
    background:
      radial-gradient(ellipse at 97% 2%, #89eed936, transparent 51%),
      linear-gradient(126deg, #f8fafc 51%, #edf8ff 100%);
    box-shadow: inset 0 1px #87b8b4;
  }
  [data-cinema-scroll="home"] > section:not(:first-child)::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0 auto 0 clamp(10px, 3vw, 48px);
    width: 2px;
    background: linear-gradient(#0f766e, #89eed9 32%, transparent 84%);
    pointer-events: none;
  }
  [data-cinema-scroll="home"] > #leadership {
    background:
      radial-gradient(ellipse at 100% 3%, #214654, transparent 60%),
      linear-gradient(158deg, #0b1420, #142b38);
    box-shadow: inset 0 1px #587e8e;
  }
  [data-cinema-scroll="home"] > #leadership > :is(h2, p) { color: #edf6fc; }
  [data-cinema-scroll="home"] > #leadership .section-eyebrow { color: #99f6e4; }
  [data-cinema-scroll="home"] > #leadership article {
    border: 1px solid #587e8e;
    background: linear-gradient(155deg, #152c39, #0f172a);
  }

  [data-cinema-scroll="detail"] {
    background:
      repeating-linear-gradient(148deg, transparent 0 39px, #7fabb21f 40px, transparent 41px),
      radial-gradient(ellipse at 100% 6%, #89eed94a, transparent 42%),
      linear-gradient(145deg, #edf8ff, #f8fafc 65%, #edf8ff);
  }
  [data-cinema-content] { position: relative; isolation: isolate; }
  [data-cinema-content]::before,
  [data-cinema-content]:not([data-cinema-shelf-container])::after {
    content: "";
    position: absolute;
    pointer-events: none;
  }
  [data-cinema-content]::before {
    inset: 0 auto 0 -12px;
    width: 2px;
    background: linear-gradient(#0f766e 2%, #89eed9 35%, #7fabb2 66%, transparent);
  }
  [data-cinema-content]:not([data-cinema-shelf-container])::after {
    inset: 38px auto auto 0;
    height: 2px;
    width: min(31vw, 140px);
    background: linear-gradient(90deg, #0f766e, #89eed9, transparent);
  }
  [data-cinema-content] nav[aria-label="Experimentos"] > a:not([aria-current]) {
    background: linear-gradient(145deg, #f8fafc, #edf8ff);
  }

  [data-cinema-timeline] {
    position: relative;
    isolation: isolate;
  }
  [data-cinema-timeline]::before {
    position: absolute;
    z-index: -1;
    inset: 0 auto 0 38px;
    width: 2px;
    content: "";
    background: linear-gradient(#0f766e, #89eed9, transparent);
    pointer-events: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    html[data-portfolio-route-motion] {
      --cinema-duration: 510ms;
      --cinema-commit: var(--cinema-duration);
      --cinema-selection: 155ms;
      --cinema-exit: var(--cinema-duration);
      --cinema-ease: cubic-bezier(.32,.14,.21,1);
      --cinema-travel: 8px;
      --decision-closed: polygon(0 0, 0 0, 0 100%, 0 100%);
      --decision-open: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    }
    html[data-portfolio-route-motion="return"] {
      --decision-closed: polygon(100% 0, 100% 0, 100% 100%, 100% 100%);
    }
    html[data-portfolio-route-motion] .site-masthead { view-transition-name: cinema-masthead; }
    html[data-portfolio-route-motion] .site-masthead a[data-cinema-picked] {
      view-transition-name: cinema-selection;
      background: #214654;
      box-shadow: inset 0 -2px #89eed9;
      color: #edf8ff;
    }
    html[data-portfolio-route-motion]::view-transition-group(cinema-selection) {
      z-index: 9;
      animation: none;
    }
    html[data-portfolio-route-motion]::view-transition-old(cinema-selection) {
      animation: cinema-note var(--cinema-selection) ease-out both;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-selection) { display: none; }
    @keyframes cinema-note {
      from { opacity: 1; transform: translateY(1px); }
      56% { opacity: 1; }
      to { opacity: 0; transform: translateY(-2px); }
    }
    html[data-portfolio-route-motion]::view-transition { pointer-events: none; }
    html[data-portfolio-route-motion]::view-transition-group(root) { animation-duration: var(--cinema-duration); }
    html[data-portfolio-route-motion]::view-transition-group(cinema-masthead) {
      z-index: 8;
      animation: none;
    }
    html[data-portfolio-route-motion]::view-transition-old(cinema-masthead) {
      display: none;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-masthead) { animation: none; }
    html[data-portfolio-route-motion]::view-transition-old(root) {
      animation: cinema-exit var(--cinema-exit) var(--cinema-ease) both;
      mix-blend-mode: normal;
    }
    html[data-portfolio-route-motion]::view-transition-new(root) {
      animation: cinema-destination var(--cinema-commit) var(--cinema-ease) both;
      mix-blend-mode: normal;
    }
    html[data-cinema-arrival] [data-cinema-lead]:not([data-editorial-lead]) {
      animation: cinema-type 210ms var(--cinema-ease) 110ms both;
    }

    html[data-portfolio-route-motion][data-career-entry] {
      --cinema-duration: 540ms;
      --cinema-selection: 165ms;
      --career-settle: cubic-bezier(.22,.7,.25,1);
    }
    html[data-career-entry] #main-navigation:not([hidden]) {
      view-transition-name: career-menu;
    }
    html[data-career-entry]::view-transition-group(career-menu) { display: none; }
    html[data-portfolio-route-motion][data-career-entry]::view-transition-old(root) {
      z-index: 2;
      animation: career-recede 108ms var(--career-settle) both;
    }
    html[data-portfolio-route-motion][data-career-entry]::view-transition-new(root) {
      animation: career-field 108ms linear both;
    }
    [data-editorial-lead] {
      animation: editorial-lead 510ms cubic-bezier(.23,.7,.25,1) var(--editorial-lead-delay, 155ms) both;
    }
    [data-editorial-return] { --editorial-lead-delay: 420ms; }
    [data-editorial-lead][data-reveal-state="pending"] { animation: none; }
    [data-editorial-lead][data-reveal-state="entered"] { --editorial-lead-delay: 0ms; }
    @keyframes editorial-lead {
      from { transform: translateY(20px); opacity: .92; }
      to { transform: none; opacity: 1; }
    }

    @keyframes career-recede {
      0% { transform: none; opacity: 1; }
      43% { opacity: 1; }
      100% { transform: translateY(-12px) scale(.97); opacity: 0; }
    }
    @keyframes career-field {
      from { opacity: 1; }
      to { opacity: 1; }
    }
    @keyframes cinema-exit {
      /* Keep the outgoing page covering the entire viewport until the incoming
         page paints over it. Moving it away exposes the canvas behind the wipe. */
      from, to { transform: none; opacity: 1; }
    }
    @keyframes cinema-destination {
      from { clip-path: var(--decision-closed); }
      to { clip-path: var(--decision-open); }
    }
    @keyframes cinema-type {
      from { opacity: .75; transform: translateY(var(--cinema-travel)); }
      to { opacity: 1; transform: none; }
    }

    #main-navigation:not([hidden]) {
      /* Keep the links' hitboxes stable while the menu comes into view. */
      animation: editorial-menu-open 150ms var(--cinema-ease, ease-out) both;
    }
    @keyframes editorial-menu-open {
      from { opacity: .7; }
      to { opacity: 1; }
    }
    .site-masthead :is(#main-navigation, .desktop-nav) a:active {
      background-color: #214654;
      box-shadow: inset 0 -2px #89eed9;
    }
    .editorial-card-link {
      display: inline-flex;
      align-items: center;
      transition: transform 150ms ease, outline-offset 150ms ease, background-color 150ms ease;
    }
    [data-cinema-content] nav[aria-label="Experimentos"] > .editorial-card-link {
      display: block;
    }
    .editorial-card-link:focus-visible { outline-offset: 4px; }
    [data-editorial-card]:focus-within {
      outline: 2px solid #0f766e;
      outline-offset: 3px;
    }
    @media (hover: hover) and (pointer: fine) {
      .editorial-card-link:not([data-decision-pointer]):hover { transform: translateY(-2px); }
    }
    .editorial-card-link:not([data-decision-pointer]):active { transform: translateY(1px); }

    #main-navigation a,
    .site-masthead button[aria-controls="main-navigation"],
    [data-cinema-content] nav[aria-label="Experimentos"] > a,
    .hero-actions-cinema a,
    [data-cinema-scene] .back,
    .site-masthead .desktop-nav a {
      transition: transform 170ms ease, background-color 170ms ease, color 170ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      [data-cinema-content] nav[aria-label="Experimentos"] > a:not([data-decision-pointer]):hover,
      .hero-actions-cinema a:not([data-decision-pointer]):hover,
      [data-cinema-scene] .back:not([data-decision-pointer]):hover,
      .site-masthead .desktop-nav a:hover { transform: translateY(-2px); }
    }
    #main-navigation a:active,
    .site-masthead button[aria-controls="main-navigation"]:active,
    [data-cinema-content] nav[aria-label="Experimentos"] > a:not([data-decision-pointer]):active,
    .hero-actions-cinema a:not([data-decision-pointer]):active,
    [data-cinema-scene] .back:not([data-decision-pointer]):active,
    .site-masthead .desktop-nav a:active { transform: translateY(2px); }

    @supports not (view-transition-name: cinema-title) {
      [data-cinema-title] { animation: cinema-type 150ms ease-out both; --cinema-travel: 5px; }
    }

    @supports (animation-timeline: scroll()) {
      .site-masthead::before {
        position: absolute;
        z-index: 1;
        inset: auto 0 -1px;
        height: 2px;
        content: "";
        pointer-events: none;
        transform-origin: left center;
        background: linear-gradient(90deg, #0f766e, #89eed9);
        animation: cinema-progress linear both;
        animation-timeline: scroll(root block);
      }
      @keyframes cinema-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    }
    @supports (animation-timeline: view()) {
      [data-cinema-scroll="home"] > section:not(:first-child)::before {
        transform-origin: top;
        animation: cinema-chapter-track linear both;
        animation-timeline: view(block);
        animation-range: entry 4% entry 89%;
      }
      [data-cinema-content]:not([data-cinema-shelf-container])::after {
        transform-origin: left;
        animation: cinema-progress linear both;
        animation-timeline: view(block);
        animation-range: entry 0% entry 67%;
      }
      @keyframes cinema-chapter-track { from { transform: scaleY(.25); } to { transform: scaleY(1); } }
      [data-cinema-scene] { view-timeline-name: --cinema-banner; }
      [data-cinema-scene]::before {
        animation: cinema-ambient linear both;
        animation-timeline: --cinema-banner;
        animation-range: exit 0% exit 70%;
      }
      .cinema-home::after {
        animation: cinema-ambient linear both;
        animation-timeline: scroll(root block);
        animation-range: 0px 620px;
      }
      @keyframes cinema-ambient {
        from { transform: translateY(0); }
        to { transform: translateY(26px); }
      }
      [data-cinema-timeline] > li:not([data-card-reveal]),
      [data-cinema-image] {
        animation: cinema-surface-arrival linear both;
        animation-timeline: view(block);
        animation-range: entry 0% entry 84%;
      }
      [data-cinema-timeline] > li h2,
      [data-cinema-timeline] > li dl {
        animation: cinema-copy-arrival linear both;
        animation-timeline: view(block);
        animation-range: entry 6% entry 89%;
      }
      [data-cinema-timeline] > li dl { animation-range: entry 14% entry 92%; }
      /* Readable even before the first scroll frame. Never move the section,
         its anchor target, or an interactive descendant. */
      [data-section-rise] > h2 {
        animation: cinema-section-rise cubic-bezier(.28,.16,.18,1) both;
        animation-timeline: view(block);
        animation-range: cover 1% cover 36%;
      }
      [data-section-rise]:focus-within > h2 { animation: none; }
      @keyframes cinema-section-rise {
        from { transform: translateY(var(--cinema-section-rise, 32px)); opacity: .88; }
        to { transform: none; opacity: 1; }
      }
      @keyframes cinema-surface-arrival {
        from { transform: translateY(20px); opacity: .91; }
        to { transform: none; opacity: 1; }
      }
      @keyframes cinema-copy-arrival {
        from { transform: translateY(11px); }
        to { transform: none; }
      }
    }

    @media (max-width: 760px) {
      html[data-portfolio-route-motion] {
        --cinema-duration: 425ms;
        --cinema-commit: var(--cinema-duration);
        --cinema-selection: 119ms;
        --cinema-exit: var(--cinema-duration);
        --cinema-travel: 7px;
      }

    }
  }

  .editorial-chapter-ink { display: inline-block; position: relative; }
  .editorial-chapter-masks {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: clip;
    white-space: nowrap;
  }
  .editorial-chapter-mask {
    position: absolute;
    inset: 0;
    opacity: 0;
  }
  @media (prefers-reduced-motion: no-preference) and (forced-colors: none) {
    [data-editorial-heading="writing"] .editorial-glyph {
      opacity: 0;
      animation: editorial-glyph 20ms linear var(--editorial-delay) forwards;
    }
    [data-editorial-chapter="decoding"] .editorial-chapter-final {
      animation: editorial-chapter-restored 260ms steps(1, end) both;
    }
    [data-editorial-chapter="decoding"] .editorial-chapter-mask-first {
      animation: editorial-chapter-mask 127ms steps(1, end) forwards;
    }
    [data-editorial-chapter="decoding"] .editorial-chapter-mask-last {
      animation: editorial-chapter-mask 133ms steps(1, end) 127ms forwards;
    }
    @keyframes editorial-chapter-restored { from { opacity: 0; } to { opacity: 1; } }
    @keyframes editorial-chapter-mask { from { opacity: 1; } to { opacity: 0; } }
    /* Reveal at the start of each stagger, never at a floating-point end step. */
    @keyframes editorial-glyph {
      from, to { opacity: 1; }
    }

  }
  @media print {
    [data-editorial-heading] .editorial-glyph,
    [data-editorial-chapter] .editorial-chapter-final { animation: none !important; opacity: 1 !important; }
    .editorial-chapter-masks { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
  }
`;
