import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useRouteMotion } from "../../app/useRouteMotion";

type RouteMotionLinkProps = {
  to: string;
  className?: string;
  children: ReactNode;
};

export function RouteMotionLink({ to, className, children }: RouteMotionLinkProps) {
  const animateRoute = useRouteMotion();
  return (
    <Link to={to} className={className} onClick={(event) => animateRoute(event, to)}>
      {children}
    </Link>
  );
}
