import type { Metadata } from "next";

const siteName = "Melivora Growth";
const description =
  "Agência de estratégia, posicionamento, performance e crescimento para marcas que querem vender mais com direção.";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://melivora-growth.local";

export function createMetadata({
  title,
  description: pageDescription = description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
} = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | Crescimento que não recua`;
  const url = new URL(path, siteUrl).toString();

  return {
    title: fullTitle,
    description: pageDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: pageDescription,
      url,
      siteName,
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription,
    },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  slogan: "Crescimento que não recua.",
  url: siteUrl,
  sameAs: [],
};
