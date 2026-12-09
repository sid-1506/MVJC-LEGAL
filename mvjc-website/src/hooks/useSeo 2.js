import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { routeForPath } from "@shared/routes.js";

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Keeps the title, description, canonical link and Open Graph tags in step with the address while
// the visitor moves between pages. The first load already has them in its HTML (shared/seo.js).
export default function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = routeForPath(pathname);
    document.title = route.title;
    setMeta('meta[name="description"]', "content", route.description);
    setMeta('meta[property="og:title"]', "content", route.title);
    setMeta('meta[property="og:description"]', "content", route.description);
    setMeta('meta[name="twitter:title"]', "content", route.title);
    setMeta('meta[name="twitter:description"]', "content", route.description);
    const robots = document.head.querySelector('meta[name="robots"]');
    if (route.noindex) setMeta('meta[name="robots"]', "content", "noindex");
    else robots?.remove();
    // The public address: SITE.url once the client provides it, otherwise the one being visited.
    const url = (SITE.url || window.location.origin).replace(/\/$/, "") + route.path;
    setMeta('meta[property="og:url"]', "content", url);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [pathname]);
}
