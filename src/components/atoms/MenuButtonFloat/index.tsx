import { useEffect, useRef, useState } from "react";
import { CgMenuGridO } from "react-icons/cg";
import { NavLink, useLocation } from "react-router-dom";
import { RouteMotionLink } from "../../shared/RouteMotionLink";
import { isOrdinaryLinkClick, useRouteMotion } from "../../../app/useRouteMotion";
import { useSectionJump } from "../../../app/useSectionJump";
import { NAVIGATION, ROUTES } from "../../../app/routes";
import { Header, Menu, MenuButton, MenuItem } from "./styles";

const featured = [ROUTES.home, ROUTES.career, ROUTES.lab];

const homeSections = [
  ["#about", "Presentación"],
  ["#leadership", "Mi enfoque"],
  ["#contribution", "En qué puedo aportar"],
  ["#principles", "Principios"],
  ["#career", "Evolución profesional"],
  ["#case-study", "Caso destacado"],
  ["#skills", "Capacidades técnicas"],
  ["#conversation", "Conversemos"],
] as const;

const MenuButtonFloat = () => {
  const [isVisible, setIsVisible] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { pathname, search, hash } = useLocation();
  const animateRoute = useRouteMotion();
  const jump = useSectionJump();

  useEffect(() => {
    if (!isVisible) return undefined;

    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target) &&
        !buttonRef.current?.contains(event.target)
      ) {
        setIsVisible(false);
      }
    };
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVisible(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [isVisible]);

  useEffect(() => {
    setIsVisible(false);
  }, [pathname, search, hash]);

  const closeMenu = () => {
    setIsVisible(false);
    buttonRef.current?.focus();
  };

  return (
    <Header className="site-masthead">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          const main = document.getElementById("main-content");
          if (!main) return;
          event.preventDefault();
          main.focus();
          main.scrollIntoView({ block: "start", behavior: "instant" });
        }}
      >
        Saltar al contenido
      </a>
      <RouteMotionLink to={ROUTES.home} className="brand">
        <span>Technical Lead</span>
        Ariel Aguilar
      </RouteMotionLink>
      <nav className="desktop-nav" aria-label="Accesos principales">
        {NAVIGATION.filter(({ to }) => featured.some((route) => route === to)).map(
          ({ to, label }) => (
            <NavLink key={to} to={to} end onClick={(event) => animateRoute(event, to)}>
              {label}
            </NavLink>
          ),
        )}
      </nav>
      <MenuButton
        ref={buttonRef}
        type="button"
        aria-label={`${isVisible ? "Cerrar" : "Abrir"} navegación: Menú`}
        aria-controls="main-navigation"
        aria-expanded={isVisible}
        onClick={() => setIsVisible((visible) => !visible)}
      >
        <CgMenuGridO size={20} aria-hidden="true" />
        Menú
      </MenuButton>

      <Menu
        id="main-navigation"
        ref={menuRef}
        aria-label="Navegación principal"
        hidden={!isVisible}
      >
        {isVisible && (
          <>
            {NAVIGATION.map(({ to, label }) => (
              <MenuItem
                as={NavLink}
                key={to}
                to={to}
                end
                onClick={(event) => {
                  if (!isOrdinaryLinkClick(event)) return;
                  if (!animateRoute(event, to, () => setIsVisible(false))) closeMenu();
                }}
              >
                {label}
              </MenuItem>
            ))}
            {pathname === ROUTES.home && (
              <>
                <p className="menu-section">En esta página</p>
                {homeSections.map(([href, label]) => (
                  <MenuItem
                    key={href}
                    href={href}
                    onClick={(event) => jump(event, href, () => setIsVisible(false))}
                  >
                    {label}
                  </MenuItem>
                ))}
              </>
            )}
          </>
        )}
      </Menu>
    </Header>
  );
};

export default MenuButtonFloat;
