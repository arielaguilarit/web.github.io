import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  color: #0f172a;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
  }
`;

export const Main = styled.main`
  scroll-margin-top: 66px;
  display: flex;
  flex-direction: column;

  & > section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
    min-height: 70vh;
    padding: 88px clamp(24px, 7vw, 112px);
    scroll-margin-top: 90px;
  }

  & > section:first-child {
    min-height: 0;
    padding: 0;
  }

  & > section:nth-child(odd) {
    background-color: #f8fafc;
  }

  & > section:nth-child(even) {
    background-color: #ffffff;
  }

  h2 {
    color: #0f172a;
    font-size: clamp(2rem, 4vw, 3rem);
    letter-spacing: -0.04em;
  }

  p {
    color: #475569;
    max-width: 68ch;
  }

  strong {
    color: #0f766e;
  }

  a {
    color: #0f766e;
    font-weight: 700;
    text-underline-offset: 3px;
  }

  .section-eyebrow {
    color: #0f766e;
    font-size: 0.78rem;
    font-weight: 850;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .section-cta {
    display: inline-flex;
    width: fit-content;
    min-height: 48px;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
  }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: scroll()) {
      &::before {
        position: fixed;
        z-index: 6;
        inset: 0 0 auto;
        height: 2px;
        content: "";
        pointer-events: none;
        transform-origin: left center;
        background: linear-gradient(90deg, #0f766e, #89eed9);
        animation: portfolio-reading-progress linear both;
        animation-timeline: scroll(root block);
      }
      @keyframes portfolio-reading-progress {
        from { transform: scaleX(0); }
        to { transform: scaleX(1); }
      }
    }
    @supports (view-timeline-name: --portfolio-section) {
      & > section:not(:first-child) { view-timeline-name: --portfolio-section; }
      & > section:not(:first-child) :is(h2, p) {
        animation: portfolio-section-arrive linear both;
        animation-timeline: --portfolio-section;
        animation-range: entry 12% entry 75%;
      }
      & > section:not(:first-child) p { animation-range: entry 22% entry 86%; }
      @keyframes portfolio-section-arrive {
        from { transform: translateY(9px); }
        to { transform: none; }
      }
    }
  }

  @media (max-width: 768px) {

    & > section {
      min-height: auto;
      padding: 56px 24px;
    }

    & > section:first-child { padding: 0; }
  }
`;
