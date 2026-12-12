export const pageRoutes = {
  home: "/",
  features: "/features/",
  calcbar: "/compare/calcbar-1-6/",
  spotlight: "/compare/spotlight-calculator/",
  appleCalculator: "/compare/apple-calculator/",
  numiSoulver: "/compare/numi-soulver/",
  floating: "/guides/floating-calculator/",
  expressions: "/guides/calculator-expressions/",
} as const;

export type PageKey = keyof typeof pageRoutes;
export type ResourceKey = Exclude<PageKey, "home">;
export type ArticleKey = Exclude<ResourceKey, "features">;

export const resourceKeys = [
  "features",
  "calcbar",
  "spotlight",
  "appleCalculator",
  "numiSoulver",
  "floating",
  "expressions",
] as const satisfies readonly ResourceKey[];

export const articleKeys = [
  "calcbar",
  "spotlight",
  "appleCalculator",
  "numiSoulver",
  "floating",
  "expressions",
] as const satisfies readonly ArticleKey[];

export const localizedRoutes = [
  { slug: "features", page: "features", kind: "features" },
  { slug: "compare/calcbar-1-6", page: "calcbar", kind: "article" },
  { slug: "compare/spotlight-calculator", page: "spotlight", kind: "article" },
  { slug: "compare/apple-calculator", page: "appleCalculator", kind: "article" },
  { slug: "compare/numi-soulver", page: "numiSoulver", kind: "article" },
  { slug: "guides/floating-calculator", page: "floating", kind: "article" },
  { slug: "guides/calculator-expressions", page: "expressions", kind: "article" },
] as const;
