import { useEffect } from "react";
import { useLocation } from "wouter";
import { useListBlogPosts, useListProducts } from "@workspace/api-client-react";
import { useSiteCopy } from "@/lib/site-content";
import { canonicalOrigin, publicPageSeo } from "@/lib/page-seo";

export default function SiteMetadata() {
  const copy = useSiteCopy("seo");
  const [location] = useLocation();
  const pathname = location.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const articleSlug = /^\/blog\/([^/]+)$/.exec(pathname)?.[1];
  const productSlug = /^\/products\/([^/]+)$/.exec(pathname)?.[1];
  const articles = useListBlogPosts({ query: { queryKey: ["/api/blog/posts"], enabled: Boolean(articleSlug) } });
  const products = useListProducts({ query: { queryKey: ["/api/products"], enabled: Boolean(productSlug) } });
  const article = articles.data?.find(post => post.slug === articleSlug);
  const product = products.data?.find(item => item.slug === productSlug);
  const page = publicPageSeo[pathname];
  const siteName = copy("site-name", "EMINENCE");
  let title = copy("title", "Eminence Technology Solutions");
  let description = copy("description", "Eminence Technology Solutions — Engineering the Future.");
  if (page) {
    title = copy(`${page.key}-title`, page.title);
    description = copy(`${page.key}-description`, page.description);
  } else if (articleSlug) {
    title = `${article?.title ?? "Article"} | ${siteName}`;
    description = article?.excerpt ?? description;
  } else if (productSlug) {
    title = `${product?.name ?? "Product"} | ${siteName}`;
    description = product?.tagline ?? description;
  }
  const missing = (!page && pathname !== "/" && !articleSlug && !productSlug) ||
    Boolean(articleSlug && articles.isSuccess && !article) ||
    Boolean(productSlug && products.isSuccess && !product);
  const privatePage = pathname === "/admin" || pathname.startsWith("/admin/");
  const noindex = missing || privatePage;
  if (missing && !privatePage) title = `Page not found | ${siteName}`;
  const canonical = canonicalOrigin + pathname;

  useEffect(() => {
    document.title = title;
    function meta(attribute: "name" | "property", key: string, value: string) {
      let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}='${key}']`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = value;
    }
    meta("name", "description", description);
    meta("property", "og:title", title);
    meta("property", "og:description", description);
    meta("property", "og:type", articleSlug && !missing ? "article" : "website");
    meta("name", "twitter:title", title);
    meta("name", "twitter:description", description);
    meta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    if (noindex) {
      document.querySelectorAll("link[rel='canonical'], meta[property='og:url']").forEach(element => element.remove());
    } else {
      let link = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonical;
      meta("property", "og:url", canonical);
    }
  }, [title, description, canonical, noindex, articleSlug, missing]);
  return null;
}
