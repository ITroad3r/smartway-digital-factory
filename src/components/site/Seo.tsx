import { useEffect } from "react";

const DEFAULT_OG_IMAGE = "https://smartways.ma/images/social-preview.jpg";

interface Props {
  title: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  twitterCard?: string;
  twitterHandle?: string;
  robots?: string;
  structuredData?: Record<string, any> | Array<Record<string, any>>;
  siteName?: string;
  alternates?: Array<{ hreflang: string; href: string }>;
}

const setMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setLink = (rel: string, href: string, extra?: Record<string, string>) => {
  const key = extra?.hreflang ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]` : `link[rel="${rel}"]`;
  let el = document.head.querySelector(key) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (extra?.hreflang) el.setAttribute("hreflang", extra.hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export default function Seo({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogTitle,
  ogDescription,
  ogType = "website",
  twitterCard = "summary_large_image",
  twitterHandle,
  robots = "index,follow",
  structuredData,
  siteName = "Smartway",
  alternates,
}: Props) {
  useEffect(() => {
    document.title = title;

    if (description) setMeta('meta[name="description"]', "name", "description", description);
    if (keywords) setMeta('meta[name="keywords"]', "name", "keywords", keywords);
    setMeta('meta[name="robots"]', "name", "robots", robots);

    const canonicalHref = canonical || window.location.href.split("#")[0].split("?")[0];
    setLink("canonical", canonicalHref);
    // hreflang alternates — remove any previous dynamic ones so language-specific pages emit correct pairs
    document.head.querySelectorAll('link[rel="alternate"][data-seo="hreflang"]').forEach((n) => n.remove());
    const emit = (hreflang: string, href: string) => {
      const el = document.createElement("link");
      el.setAttribute("rel", "alternate");
      el.setAttribute("hreflang", hreflang);
      el.setAttribute("href", href);
      el.setAttribute("data-seo", "hreflang");
      document.head.appendChild(el);
    };
    if (alternates && alternates.length) {
      alternates.forEach((a) => emit(a.hreflang, a.href));
    } else {
      emit("en", canonicalHref);
      emit("fr", canonicalHref);
      emit("x-default", canonicalHref);
    }

    // Open Graph
    setMeta('meta[property="og:title"]', "property", "og:title", ogTitle || title);
    if (ogDescription || description) {
      setMeta('meta[property="og:description"]', "property", "og:description", ogDescription || description!);
    }
    setMeta('meta[property="og:type"]', "property", "og:type", ogType);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalHref);
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", siteName);
    setMeta('meta[property="og:locale"]', "property", "og:locale", document.documentElement.lang === "fr" ? "fr_FR" : "en_US");
    const socialImage = ogImage || DEFAULT_OG_IMAGE;
    setMeta('meta[property="og:image"]', "property", "og:image", socialImage);
    setMeta('meta[property="og:image:secure_url"]', "property", "og:image:secure_url", socialImage);
    setMeta('meta[property="og:image:width"]', "property", "og:image:width", "1200");
    setMeta('meta[property="og:image:height"]', "property", "og:image:height", "630");
    setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", ogTitle || title);

    // Twitter
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", twitterCard);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", ogTitle || title);
    if (ogDescription || description) {
      setMeta('meta[name="twitter:description"]', "name", "twitter:description", ogDescription || description!);
    }
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", socialImage);
    setMeta('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", ogTitle || title);
    if (twitterHandle) setMeta('meta[name="twitter:site"]', "name", "twitter:site", twitterHandle);

    // Structured data (JSON-LD) — remove any previous dynamic blocks first
    document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((n) => n.remove());
    if (structuredData) {
      const arr = Array.isArray(structuredData) ? structuredData : [structuredData];
      arr.forEach((data) => {
        const s = document.createElement("script");
        s.type = "application/ld+json";
        s.setAttribute("data-seo", "jsonld");
        s.text = JSON.stringify(data);
        document.head.appendChild(s);
      });
    }
  }, [title, description, keywords, canonical, ogImage, ogTitle, ogDescription, ogType, twitterCard, twitterHandle, robots, structuredData, siteName, alternates]);

  return null;
}
