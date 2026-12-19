import styled from "styled-components";

export const Header = styled.header`
  position: sticky;
  z-index: 5;
  top: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: clamp(12px, 3vw, 32px);
  padding: 9px max(16px, calc((100% - 1160px) / 2));
  min-height: 66px;
  background: #101e29;
  color: #edf6fc;
  border-bottom: 1px solid #365363;

  a { color: inherit; text-decoration: none; }
  .brand {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 44px;
    font-size: 0.96rem;
    font-weight: 750;
    line-height: 1.25;
    white-space: nowrap;
  }
  .brand span {
    color: #a7bbc8;
    font: 600 0.65rem/1.5 ui-monospace, monospace;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .desktop-nav {
    display: flex;
    align-items: center;
    gap: clamp(12px, 2vw, 30px);
    margin-left: auto;
  }
  .desktop-nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: 0.9rem;
    font-weight: 650;
  }
  a[aria-current="page"] {
    color: #9af4e1;
    text-decoration: underline;
    text-underline-offset: 5px;
  }
  .skip-link {
    position: absolute;
    left: 16px;
    top: 8px;
    padding: 10px 14px;
    background: #101e29;
    transform: translateY(calc(-100% - 12px));
  }
  .skip-link:focus { transform: translateY(0); }
  :is(a, button):focus-visible {
    outline: 3px solid #ffd3a2;
    outline-offset: 3px;
  }

  @media (max-width: 760px) {
    .desktop-nav { display: none; }
  }
`;

export const MenuButton = styled.button`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid #597686;
  border-radius: 8px;
  background: #1b3442;
  color: #edf6fc;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 160ms ease;

  &:hover, &[aria-expanded="true"] { background: #264957; }
`;

export const Menu = styled.nav`
  position: absolute;
  display: flex;
  flex-direction: column;
  top: calc(100% + 8px);
  right: max(16px, calc((100% - 1160px) / 2));
  min-width: min(245px, calc(100vw - 32px));
  max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 82px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px;
  background: #162a37;
  border: 1px solid #597686;
  box-shadow: 0 16px 32px #08101bb3;
  border-radius: 12px;

  &[hidden] { display: none; }

  .menu-section {
    padding: 10px 12px 4px;
    border-top: 1px solid #4c6775;
    color: #bdd0dc;
    font-size: 0.78rem;
    font-weight: 700;
  }
`;

export const MenuItem = styled.a`
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 7px 12px;
  border-radius: 7px;
  color: #edf6fc;
  font-size: 0.92rem;
  font-weight: 650;
  cursor: pointer;

  &[aria-current="page"], &:hover { background-color: #244552; }
  &&:focus-visible { outline-offset: -3px; }
`;
