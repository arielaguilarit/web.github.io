import { useEffect, useRef, useState } from "react";
import { CgMenuGridO } from "react-icons/cg";
import { NavLink, useLocation } from "react-router-dom";
import { NAVIGATION, ROUTES } from "../../../app/routes";
import { Menu, MenuButton, MenuItem } from "./styles";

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
  const { pathname } = useLocation();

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
  }, [pathname]);

  const closeMenu = () => {
    setIsVisible(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      <MenuButton
        ref={buttonRef}
        type="button"
        aria-label={`${isVisible ? "Cerrar" : "Abrir"} navegación`}
        aria-controls="main-navigation"
        aria-expanded={isVisible}
        onClick={() => setIsVisible((visible) => !visible)}
      >
        <CgMenuGridO size={20} aria-hidden="true" />
      </MenuButton>

      {isVisible && (
        <Menu id="main-navigation" ref={menuRef} aria-label="Navegación principal">
          {NAVIGATION.map(({ to, label }) => (
            <MenuItem as={NavLink} key={to} to={to} end onClick={closeMenu}>
              {label}
            </MenuItem>
          ))}
          {pathname === ROUTES.home && (
            <>
              <p className="menu-section">En esta página</p>
              {homeSections.map(([href, label]) => (
                <MenuItem key={href} href={href} onClick={closeMenu}>
                  {label}
                </MenuItem>
              ))}
            </>
          )}
        </Menu>
      )}
    </>
  );
};

export default MenuButtonFloat;
