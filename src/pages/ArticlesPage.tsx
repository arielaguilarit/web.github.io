import { useRef } from "react";
import styled, { keyframes } from "styled-components";
import { articleRoutes, ROUTES } from "../app/routes";
import PageHeader from "../components/shared/PageHeader";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { CaseSections, DetailContent, DetailPage } from "../components/shared/styles";
import type { Article } from "../content/articles";
import { sections } from "../content/sections";
import { articleSectionId, useArticleReading } from "./useArticleReading";

const paragraphArrival = keyframes`
  from { transform: translateY(28px); opacity: .84; }
  to { transform: none; opacity: 1; }
`;

const Reading = styled.article`
  max-width: 68ch;
  line-height: 1.65;

  section { scroll-margin-top: 90px; }
  section + section { margin-top: 40px; }
  @media screen and (prefers-reduced-motion: no-preference) {
    section:not(:target):not(:focus-within) > [data-article-arrival="entered"] {
      animation: ${paragraphArrival} 590ms cubic-bezier(.28,.36,.35,1) backwards;
    }
  }
  p + p, li + li { margin-top: 12px; }
  ol, ul { padding-inline-start: 1.5em; }
`;

const ArticleFigure = styled.figure`
  margin: 0 0 40px;

  img { display: block; max-width: 100%; height: auto; }
  figcaption { margin-top: 12px; color: #475569; font-size: 0.95rem; }
`;

export const ArticlesPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Portafolio"
      title={sections.articles.title}
      description={sections.articles.description}
    />
    <DetailContent>
      <CaseSections>
        {articleRoutes.map(({ path, article }) => (
          <section key={path}>
            <p>{article.category}</p>
            <h2>
              <RouteMotionLink to={path}>{article.title}</RouteMotionLink>
            </h2>
            <p>{article.summary}</p>
          </section>
        ))}
      </CaseSections>
    </DetailContent>
  </DetailPage>
);

export const ArticlePage = ({ article }: { article: Article }) => {
  const reading = useRef<HTMLElement>(null);
  useArticleReading(reading, article.slug);

  return (
    <DetailPage>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        description={article.intro}
        metaDescription={article.summary}
        back={{ to: ROUTES.articles, label: "Volver a Artículos" }}
      />
      <DetailContent>
        <Reading ref={reading} aria-label={article.title}>
          <ArticleFigure>
            <img
              src={`${import.meta.env.BASE_URL}images/${article.figure.file}`}
              width={article.figure.width}
              height={article.figure.height}
              alt={article.figure.alt}
            />
            <figcaption>{article.figure.caption}</figcaption>
          </ArticleFigure>
          {article.sections.map(({ heading, paragraphs, items }) => (
            <section key={heading} id={articleSectionId(heading)} tabIndex={-1}>
              <div data-article-reveal>
                <h2>{heading}</h2>
                {paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {items && (
                  <ol>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                )}
              </div>
            </section>
          ))}
          <section id="fuentes" tabIndex={-1}>
            <h2>Fuentes</h2>
            <ul>
              {article.sources.map(({ url, label }) => (
                <li key={url}>
                  <a href={url}>{label}</a>
                </li>
              ))}
            </ul>
          </section>
        </Reading>
      </DetailContent>
    </DetailPage>
  );
};
