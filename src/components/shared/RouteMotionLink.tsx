import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useRouteMotion } from "../../app/useRouteMotion";

type RouteMotionLinkProps = {
  to: string;
  className?: string;
  magnetic?: boolean;
  card?: boolean;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "data-analytics-action"?: string;
  children: ReactNode;
};

export function RouteMotionLink({
  to,
  className,
  children,
  magnetic,
  card,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  "data-analytics-action": analyticsAction,
}: RouteMotionLinkProps) {
  const animateRoute = useRouteMotion();
  return (
    <Link
      to={to}
      className={className}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      data-analytics-action={analyticsAction}
      data-decision-pointer={card ? "card" : magnetic ? "magnet" : undefined}
      onClick={(event) => animateRoute(event, to)}
    >
      {card ? (
        <div className="decision-hit-art">{children}</div>
      ) : magnetic ? (
        <span className="decision-hit-art">{children}</span>
      ) : (
        children
      )}
    </Link>
  );
}
