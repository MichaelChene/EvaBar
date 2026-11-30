export const pageRoutes = {
  home: "/",
  features: "/features/",
  calcbar: "/compare/calcbar-1-6/",
  spotlight: "/compare/spotlight-calculator/",
  floating: "/guides/floating-calculator/",
  expressions: "/guides/calculator-expressions/",
} as const;

export type PageKey = keyof typeof pageRoutes;
export type ResourceKey = Exclude<PageKey, "home">;
export type ArticleKey = Exclude<ResourceKey, "features">;

export const resourceKeys = ["features", "calcbar", "spotlight", "floating", "expressions"] as const satisfies readonly ResourceKey[];
export const articleKeys = ["calcbar", "spotlight", "floating", "expressions"] as const satisfies readonly ArticleKey[];

export const localizedRoutes = [
  { slug: "features", page: "features", kind: "features" },
  { slug: "compare/calcbar-1-6", page: "calcbar", kind: "article" },
  { slug: "compare/spotlight-calculator", page: "spotlight", kind: "article" },
  { slug: "guides/floating-calculator", page: "floating", kind: "article" },
  { slug: "guides/calculator-expressions", page: "expressions", kind: "article" },
] as const;
