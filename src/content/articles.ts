import directRoutesArticle from "./directRoutesArticle.json";

export type Article = Readonly<{
  slug: string;
  category: string;
  title: string;
  summary: string;
  intro: string;
  figure: Readonly<{
    file: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }>;
  sections: readonly Readonly<{
    heading: string;
    paragraphs?: readonly string[];
    items?: readonly string[];
  }>[];
  sources: readonly Readonly<{ label: string; url: string }>[];
}>;

export const articles: readonly Article[] = [directRoutesArticle];

export function articlePath(slug: string): `/articulos/${string}` {
  return `/articulos/${slug}`;
}
