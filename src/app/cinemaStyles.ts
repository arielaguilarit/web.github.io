import { createGlobalStyle } from "styled-components";

export const CinemaStyles = createGlobalStyle`
  .cinema-veil {
    display: none;
  }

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
  [data-cinema-content]::after {
    content: "";
    position: absolute;
    pointer-events: none;
  }
  [data-cinema-content]::before {
    inset: 0 auto 0 -12px;
    width: 2px;
    background: linear-gradient(#0f766e 2%, #89eed9 35%, #7fabb2 66%, transparent);
  }
  [data-cinema-content]::after {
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
      --cinema-duration: 320ms;
      --cinema-commit: 205ms;
      --cinema-selection: 155ms;
      --cinema-exit: 110ms;
      --cinema-kicker: 90ms;
      --cinema-title: 100ms;
      --cinema-lead: 114ms;
      --cinema-ease: cubic-bezier(.22,.68,.23,1);
      --cinema-direction: 1;
      --cinema-travel: 8px;
      --cinema-mask: linear-gradient(90deg, transparent, #89eed929 48%, #b4f4ed55 51%, transparent);
    }
    html[data-portfolio-route-motion="return"] {
      --cinema-direction: -1;
    }
    html[data-portfolio-route-motion] .site-masthead { view-transition-name: cinema-masthead; }
    html[data-portfolio-route-motion] .cinema-veil {
      position: fixed;
      display: block;
      z-index: -1;
      inset: 66px auto 0 0;
      width: min(21vw, 180px);
      background: var(--cinema-mask);
      pointer-events: none;
      view-transition-name: cinema-veil;
    }
    html[data-cinema-arrival] [data-cinema-kicker] { view-transition-name: cinema-kicker; }
    html[data-cinema-arrival] [data-cinema-title] { view-transition-name: cinema-title; }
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
    html[data-cinema-arrival] [data-cinema-lead] { view-transition-name: cinema-lead; }
    html[data-portfolio-route-motion]::view-transition { pointer-events: none; }
    html[data-portfolio-route-motion]::view-transition-group(root) { animation-duration: var(--cinema-duration); }
    html[data-portfolio-route-motion]::view-transition-group(cinema-masthead) {
      z-index: 8;
      animation: none;
    }
    html[data-portfolio-route-motion]::view-transition-old(cinema-masthead),
    html[data-portfolio-route-motion]::view-transition-old(cinema-veil) {
      display: none;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-masthead) { animation: none; }
    html[data-portfolio-route-motion]::view-transition-group(cinema-veil) {
      z-index: 7;
      animation: none;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-veil) {
      animation: cinema-veil-sweep var(--cinema-duration) var(--cinema-ease) both;
      mix-blend-mode: normal;
    }
    html[data-portfolio-route-motion]::view-transition-old(root) {
      animation: cinema-exit var(--cinema-exit) ease-in both;
      mix-blend-mode: normal;
    }
    html[data-portfolio-route-motion]::view-transition-new(root) {
      animation: cinema-destination var(--cinema-commit) var(--cinema-ease) both;
      mix-blend-mode: normal;
    }
    html[data-portfolio-route-motion]::view-transition-group(cinema-kicker),
    html[data-portfolio-route-motion]::view-transition-group(cinema-title),
    html[data-portfolio-route-motion]::view-transition-group(cinema-lead) {
      z-index: 3;
      animation: none;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-kicker) {
      animation: cinema-type 150ms var(--cinema-ease) var(--cinema-kicker) both;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-title) {
      animation: cinema-type 164ms var(--cinema-ease) var(--cinema-title) both;
    }
    html[data-portfolio-route-motion]::view-transition-new(cinema-lead) {
      animation: cinema-type 142ms var(--cinema-ease) var(--cinema-lead) both;
    }

    @keyframes cinema-veil-sweep {
      from { transform: translateX(-100%); }
      to { transform: translateX(100vw); }
    }
    html[data-portfolio-route-motion="return"]::view-transition-new(cinema-veil) { animation-direction: reverse; }
    @keyframes cinema-exit {
      from { opacity: 1; transform: none; }
      to { opacity: 0; transform: translateX(calc(-9px * var(--cinema-direction))); }
    }
    @keyframes cinema-destination {
      from { transform: translateY(7px); clip-path: inset(0 0 2.2% 0); }
      to { transform: none; clip-path: inset(0); }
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
      .editorial-card-link:hover { transform: translateY(-2px); }
    }
    .editorial-card-link:active { transform: translateY(1px); }

    #main-navigation a,
    .site-masthead button[aria-controls="main-navigation"],
    [data-cinema-content] nav[aria-label="Experimentos"] > a,
    .hero-actions-cinema a,
    [data-cinema-scene] .back,
    .site-masthead .desktop-nav a {
      transition: transform 170ms ease, background-color 170ms ease, color 170ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      [data-cinema-content] nav[aria-label="Experimentos"] > a:hover,
      .hero-actions-cinema a:hover,
      [data-cinema-scene] .back:hover,
      .site-masthead .desktop-nav a:hover { transform: translateY(-2px); }
    }
    #main-navigation a:active,
    .site-masthead button[aria-controls="main-navigation"]:active,
    [data-cinema-content] nav[aria-label="Experimentos"] > a:active,
    .hero-actions-cinema a:active,
    [data-cinema-scene] .back:active,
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
      [data-cinema-content]::after {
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
      [data-cinema-timeline] > li,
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
        --cinema-duration: 265ms;
        --cinema-commit: 175ms;
        --cinema-selection: 119ms;
        --cinema-exit: 90ms;
        --cinema-kicker: 73ms;
        --cinema-title: 86ms;
        --cinema-lead: 98ms;
        --cinema-travel: 7px;
      }
      html[data-portfolio-route-motion]::view-transition-new(cinema-kicker),
      html[data-portfolio-route-motion]::view-transition-new(cinema-title),
      html[data-portfolio-route-motion]::view-transition-new(cinema-lead) {
        animation-duration: 132ms;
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
      animation: editorial-glyph 1ms steps(1, end) var(--editorial-delay) both;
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
    @keyframes editorial-glyph {
      from { opacity: 0; }
      to { opacity: 1; }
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
