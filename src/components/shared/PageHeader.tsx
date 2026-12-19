import PropTypes from "prop-types";
import { useEffect } from "react";
import { RouteMotionLink } from "./RouteMotionLink";
import { DetailHeader } from "./styles";
import { ROUTES } from "../../app/routes";

type PageHeaderProps = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
}>;

const PageHeader = ({ eyebrow, title, description }: PageHeaderProps) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Ariel Aguilar`;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = descriptionTag?.content;
    if (descriptionTag) descriptionTag.content = description;

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription) descriptionTag.content = previousDescription;
    };
  }, [description, title]);

  return (
    <DetailHeader data-route-intro>
      <RouteMotionLink to={ROUTES.home} className="back">
        ← Volver al inicio
      </RouteMotionLink>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </DetailHeader>
  );
};

PageHeader.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default PageHeader;
