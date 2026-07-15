export type NavigationItem = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  detail: string;
  outcomes: string[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type Insight = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
};

export type Project = {
  slug: string;
  title: string;
  status: string;
  excerpt: string;
};
