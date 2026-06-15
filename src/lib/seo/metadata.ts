import { siteConfig } from "@/config/site";

export type StructuredData =
  | Record<string, unknown>
  | Record<string, unknown>[];

export function absoluteUrl(path = "/") {
  const configured =
    import.meta.env.PUBLIC_SITE_URL ||
    (siteConfig.domain && !siteConfig.domain.includes("[")
      ? `https://${siteConfig.domain}`
      : "https://example.com");
  const siteUrl = URL.canParse(configured) ? configured : "https://example.com";
  return new URL(path, siteUrl).toString();
}

export function websiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.projectName,
    alternateName: siteConfig.shortName,
    url: absoluteUrl("/"),
    description: siteConfig.tagline,
  };
}

export function projectStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.projectName,
    url: absoluteUrl("/"),
    description: siteConfig.projectStatus,
    email: siteConfig.contactEmail,
    sameAs: Object.values(siteConfig.socialLinks).filter(Boolean),
  };
}

export function breadcrumbStructuredData(
  items: Array<{ href: string; label: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}
