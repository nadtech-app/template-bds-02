import site from "@/data/site.json";
import products from "@/data/products.json";
import projects from "@/data/projects.json";
import articles from "@/data/articles.json";
import collections from "@/data/collections.json";
import projectCollections from "@/data/project-collections.json";
import blogs from "@/data/blogs.json";
import pages from "@/data/pages.json";

export { site };
export type Product = (typeof products)[number];
export type Project = (typeof projects)[number];
export type Article = (typeof articles)[number];
export type Collection = (typeof collections)[number];
export type ProjectCollection = (typeof projectCollections)[number];
export type Blog = (typeof blogs)[number];
export type Page = (typeof pages)[number];
export type NavItem = { title: string; href: string; children: NavItem[] };

const pick = <T extends { handle: string }>(list: T[], handles: string[]) =>
  handles.map((h) => list.find((x) => x.handle === h)).filter((x): x is T => !!x);

export const getProducts = (handles?: string[]) => (handles ? pick(products, handles) : products);
export const getProjects = (handles?: string[]) => (handles ? pick(projects, handles) : projects);
export const getArticles = (handles?: string[]) => (handles ? pick(articles, handles) : articles);
export const dealProducts = () => pick(products, site.deals);
export const newsArticles = () => articles.filter((a) => a.blog.handle === "tin-tuc");

// Every flat URL path from the source site that the catch-all route serves.
export type Resolved =
  | { kind: "product"; item: Product }
  | { kind: "project"; item: Project }
  | { kind: "article"; item: Article }
  | { kind: "collection"; item: Collection }
  | { kind: "projectCollection"; item: ProjectCollection }
  | { kind: "blog"; item: Blog }
  | { kind: "page"; item: Page };

const sources = [
  ["product", products],
  ["project", projects],
  ["article", articles],
  ["collection", collections],
  ["projectCollection", projectCollections],
  ["blog", blogs],
  ["page", pages],
] as const;

export function resolvePath(path: string): Resolved | null {
  for (const [kind, list] of sources) {
    const item = (list as { handle: string }[]).find((x) => x.handle === path);
    if (item) return { kind, item } as Resolved;
  }
  return null;
}

export const allPaths = () => sources.flatMap(([, list]) => list.map((x) => x.handle));

export const formatPrice = (n: number) => n.toLocaleString("vi-VN").replace(/,/g, ".") + "₫";
export const discount = (p: Product) =>
  p.compareAtPrice ? Math.round((1 - p.price / p.compareAtPrice) * 100) : 0;
