import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useRouteMotion } from "../../app/useRouteMotion";

type RouteMotionLinkProps = {
  to: string;
  className?: string;
  magnetic?: boolean;
  children: ReactNode;
};

export function RouteMotionLink({ to, className, children, magnetic }: RouteMotionLinkProps) {
  const animateRoute = useRouteMotion();
  return (
    <Link
      to={to}
      className={className}
      data-decision-pointer={magnetic ? "magnet" : undefined}
      onClick={(event) => animateRoute(event, to)}
    >
      {magnetic ? <span className="decision-hit-art">{children}</span> : children}
    </Link>
  );
}
