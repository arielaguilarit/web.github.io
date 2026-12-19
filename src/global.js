import { createGlobalStyle } from "styled-components";
export default createGlobalStyle`

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  }

  :focus-visible {
    outline: 3px solid #14b8a6;
    outline-offset: 3px;
  }

  body {
    min-width: 320px;
    background: #f8fafc;
    color: ${(props) => (props.darkMode ? "white" : "#0f172a")};
    line-height: 1.5;

     /* width */
  ::-webkit-scrollbar {
    width: 8px;
  }

  /* Track */
  ::-webkit-scrollbar-track {
    background: transparent;
  }

  /* Handle */
  ::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 8px;
  }

  /* Handle on hover */
  ::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
  }

  @media (prefers-reduced-motion: no-preference) {
    html[data-portfolio-route-motion] {
      --route-depth: 14px;
      --route-exit: -9px;
      --route-edge: 10%;
      --route-arrival: 430ms;
      --route-ease: cubic-bezier(.18,.72,.27,1);
    }
    html[data-portfolio-route-motion="return"] {
      --route-depth: -10px;
      --route-exit: 8px;
      --route-edge: 0%;
      --route-arrival: 380ms;
    }

    html[data-portfolio-route-motion] .site-masthead { view-transition-name: portfolio-masthead; }
    html[data-portfolio-route-motion] [data-route-intro] { view-transition-name: portfolio-intro; }
    html[data-portfolio-route-motion]::view-transition { pointer-events: none; }

    html[data-portfolio-route-motion]::view-transition-group(root),
    html[data-portfolio-route-motion]::view-transition-group(portfolio-intro) {
      animation-duration: var(--route-arrival);
    }
    html[data-portfolio-route-motion]::view-transition-group(portfolio-masthead) {
      animation: none;
      z-index: 2;
    }
    html[data-portfolio-route-motion]::view-transition-old(portfolio-masthead) { display: none; }
    html[data-portfolio-route-motion]::view-transition-new(portfolio-masthead) { animation: none; }

    html[data-portfolio-route-motion]::view-transition-old(root),
    html[data-portfolio-route-motion]::view-transition-old(portfolio-intro) {
      animation: portfolio-route-out 230ms ease both;
      mix-blend-mode: normal;
    }

    html[data-portfolio-route-motion]::view-transition-new(root) {
      animation: portfolio-route-in var(--route-arrival) var(--route-ease) both;
      mix-blend-mode: normal;
    }

    html[data-portfolio-route-motion]::view-transition-new(portfolio-intro) {
      animation: portfolio-route-intro 360ms var(--route-ease) 65ms both;
      mix-blend-mode: normal;
    }

    html[data-portfolio-route-motion] .site-masthead::after {
      content: "";
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent 7%, #89eed9 63%, #c3fff1 87%, transparent);
      pointer-events: none;
      animation: portfolio-route-rail var(--route-arrival) var(--route-ease) both;
      transform-origin: left center;
    }
    html[data-portfolio-route-motion="return"] .site-masthead::after { transform-origin: right center; }

    @keyframes portfolio-route-out {
      from { opacity: 1; transform: none; }
      to { opacity: 0; transform: translateY(var(--route-exit)); }
    }
    @keyframes portfolio-route-in {
      from {
        opacity: .5;
        transform: translateY(var(--route-depth));
        clip-path: inset(0 0 var(--route-edge) 0 round 12px);
      }
      68% { opacity: .97; }
      to { opacity: 1; transform: none; clip-path: inset(0); }
    }
    @keyframes portfolio-route-intro {
      from { opacity: .62; transform: translateY(var(--route-depth)); }
      to { opacity: 1; transform: none; }
    }
    @keyframes portfolio-route-rail {
      0% { opacity: 0; transform: scaleX(.03); }
      24% { opacity: 1; }
      76% { opacity: .8; }
      100% { opacity: 0; transform: scaleX(1); }
    }
    @media (max-width: 760px) {
      html[data-portfolio-route-motion],
      html[data-portfolio-route-motion="return"] {
        --route-depth: 6px;
        --route-exit: -4px;
        --route-edge: 0%;
        --route-arrival: 330ms;
      }
      html[data-portfolio-route-motion="return"] {
        --route-depth: -5px;
        --route-exit: 4px;
      }
      html[data-portfolio-route-motion]::view-transition-new(portfolio-intro) {
        animation-duration: 280ms;
        animation-delay: 45ms;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    ::view-transition-old(root), ::view-transition-new(root) { animation: none; }

    *, *::before, *::after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
    }
  }
`;
