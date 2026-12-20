import PropTypes from "prop-types";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import EditorialChapter from "./EditorialChapter";
import EditorialHeading from "./EditorialHeading";
import { RouteMotionLink } from "./RouteMotionLink";
import { DetailHeader } from "./styles";
import { ROUTES } from "../../app/routes";
import { getActiveTitleEntry, hasEditorialTitle } from "../../app/editorialTitlePlans";

type PageHeaderProps = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  metaDescription?: string;
  back?: Readonly<{ to: string; label: string }>;
}>;

const PageHeader = ({
  eyebrow,
  title,
  description,
  metaDescription = description,
  back,
}: PageHeaderProps) => {
  const { pathname } = useLocation();
  const editorialPath = hasEditorialTitle(pathname) ? pathname : undefined;
  const scene = pathname === ROUTES.lab ? "lab" : pathname === ROUTES.career ? "career" : "detail";
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Ariel Aguilar`;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = descriptionTag?.content;
    if (descriptionTag) descriptionTag.content = metaDescription;

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription) descriptionTag.content = previousDescription;
    };
  }, [metaDescription, title]);

  return (
    <DetailHeader data-route-intro data-cinema-scene={scene}>
      <div className="decision-space" aria-hidden="true">
        {scene === "career" && (
          <div
            className="decision-scene-media"
            style={{
              backgroundImage: `url(${import.meta.env.BASE_URL}images/career-evolution-hero.jpg)`,
            }}
          />
        )}
      </div>
      <RouteMotionLink magnetic to={back?.to ?? ROUTES.home} className="back">
        ← {back?.label ?? "Volver al inicio"}
      </RouteMotionLink>
      <EditorialChapter key={`chapter-${pathname}`} className="eyebrow" label={eyebrow} />
      <EditorialHeading
        key={pathname}
        title={title}
        titleEntry={getActiveTitleEntry(pathname)}
        editorialPath={editorialPath}
      />
      <p
        key={`lead-${pathname}`}
        data-cinema-lead
        data-editorial-lead={editorialPath ? "" : undefined}
      >
        {description}
      </p>
    </DetailHeader>
  );
};

PageHeader.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default PageHeader;
