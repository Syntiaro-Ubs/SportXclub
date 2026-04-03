import { useEffect } from "react";

function upsertMetaTag({ name, property, content }) {
  if (!content) return;

  const selector = name
    ? `meta[name="${name}"]`
    : property
      ? `meta[property="${property}"]`
      : null;

  if (!selector) return;

  let meta = document.head.querySelector(selector);
  if (!meta) {
    meta = document.createElement("meta");
    if (name) meta.setAttribute("name", name);
    if (property) meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function upsertLinkTag({ rel, href }) {
  if (!href) return;
  if (!rel) return;

  let link = document.head.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function useSeo({ title, description, pathname }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof document === "undefined") return;

    if (title) document.title = title;

    upsertMetaTag({ name: "description", content: description });
    upsertMetaTag({ name: "robots", content: "index, follow" });

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    upsertLinkTag({ rel: "canonical", href: canonicalUrl });

    upsertMetaTag({ property: "og:site_name", content: "SportXClub" });
    upsertMetaTag({ property: "og:type", content: "website" });
    upsertMetaTag({ property: "og:title", content: title });
    upsertMetaTag({ property: "og:description", content: description });
    upsertMetaTag({ property: "og:url", content: canonicalUrl });

    upsertMetaTag({ name: "twitter:card", content: "summary" });
    upsertMetaTag({ name: "twitter:title", content: title });
    upsertMetaTag({ name: "twitter:description", content: description });
  }, [title, description, pathname]);
}
