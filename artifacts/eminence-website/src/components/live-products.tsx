import { ProductPricing } from "@/components/product-pricing";
import { useState } from "react";
import { Link } from "wouter";
import type { Product } from "@workspace/api-client-react";
import { ArrowRight, CheckCircle2, ExternalLink, Maximize2 } from "lucide-react";
import { CmsSection } from "@/components/cms-section";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { useSiteCopy } from "@/lib/site-content";

function ProductScreenshots({ product }: { product: Product }) {
  const copy = useSiteCopy("home");
  const screenshots = (product.screenshots ?? []).filter(Boolean);
  const [selectedUrl, setSelectedUrl] = useState<string>();
  const current = screenshots.includes(selectedUrl ?? "") ? selectedUrl! : screenshots[0];
  if (!current) return null;
  const index = screenshots.indexOf(current);

  return (
    <div className="min-w-0">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-950">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <span className="truncate font-medium">{product.name}</span>
          <span className="shrink-0 font-mono">{index + 1} / {screenshots.length}</span>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <button type="button" className="group relative block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2" aria-label={`${copy("live-products-enlarge", "Enlarge screenshot")}: ${product.name}, ${index + 1}`}>
              <img src={current} alt={`${product.name} screenshot ${index + 1}`} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-contain" />
              <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-slate-950/85 px-3 py-2 text-xs font-medium text-white"><Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />{copy("live-products-enlarge", "Enlarge screenshot")}</span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl">
            <DialogTitle>{product.name}</DialogTitle>
            <DialogDescription>{copy("live-products-screenshot", "Product screenshot")} {index + 1} / {screenshots.length}</DialogDescription>
            <img src={current} alt={`${product.name} screenshot ${index + 1}`} className="max-h-[65vh] w-full object-contain" />
          </DialogContent>
        </Dialog>
      </div>
      {screenshots.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto p-1" role="group" aria-label={`${product.name} screenshots`}>
          {screenshots.map((url, i) => (
            <button key={`${url}-${i}`} type="button" onClick={() => setSelectedUrl(url)} aria-pressed={current === url} aria-label={`${product.name}: ${copy("live-products-screenshot", "Product screenshot")} ${i + 1}`} className={`w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${current === url ? "border-accent ring-2 ring-accent/20" : "border-slate-200 hover:border-slate-400 dark:border-slate-700"}`}>
              <img src={url} alt="" loading="lazy" decoding="async" className="aspect-video w-full bg-white object-contain dark:bg-slate-950" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function LiveProducts({ products, isLoading = false }: { products?: Product[]; isLoading?: boolean }) {
  const copy = useSiteCopy("home");
  const liveProducts = products?.filter(product => product.status.trim().toLowerCase() === "live") ?? [];
  // Avoid an empty showcase or an availability claim before products have loaded.
  if (!isLoading && liveProducts.length === 0) return null;

  return (
    <CmsSection scope="home" sectionKey="section-live-products" id="live-products" className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-24 dark:border-slate-800 dark:bg-slate-900/40" aria-labelledby="live-products-heading">
      <div className="container mx-auto px-4">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">{copy("live-products-eyebrow", "Available now")}</p>
          <h2 id="live-products-heading" className="mb-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">{copy("live-products-heading", "Explore our live products.")}</h2>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{copy("live-products-intro", "Take a closer look at the products you can use today. Explore what they do, browse their screens, and find the right fit for your business.")}</p>
        </div>
        {isLoading ? (
          <div className="h-96 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" role="status"><span className="sr-only">{copy("live-products-loading", "Loading live products…")}</span></div>
        ) : (
          <div className="space-y-10">
            {liveProducts.map((product, index) => {
              const hasScreenshots = Boolean(product.screenshots?.some(Boolean));
              return (
                <article key={product.id} className={`grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10 lg:gap-12 ${hasScreenshots ? "lg:grid-cols-2" : ""}`}>
                  <div className={`min-w-0 ${hasScreenshots && index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
                      <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden="true" />{copy("live-products-status", "Live")}</span>
                      <span className="text-slate-500 dark:text-slate-400">{product.category}</span>
                    </div>
                    <h3 className="mb-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">{product.name}</h3>
                    <p className="mb-5 text-xl font-medium leading-relaxed text-primary dark:text-blue-300">{product.tagline}</p>
                    <p className="whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-400">{product.description}</p>
                    {Boolean(product.features?.length) && (
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {product.features?.slice(0, 4).map((feature, i) => <li key={`${feature}-${i}`} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />{feature}</li>)}
                      </ul>
                    )}
                    <div className="mt-8 flex flex-wrap gap-3">
                      {product.url && /^https?:\/\//i.test(product.url) && <Button asChild className="rounded-full"><a href={product.url} target="_blank" rel="noopener noreferrer">{copy("live-products-visit", "Visit Website")}<ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" /><span className="sr-only"> ({copy("live-products-new-tab", "opens in a new tab")})</span></a></Button>}
                      <Button asChild variant="outline" className="rounded-full"><Link href={`/products/${product.slug}`}>{copy("live-products-details", "Explore Product")}<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button>
                    </div>
                  </div>
                  {hasScreenshots && <ProductScreenshots product={product} />}
                  <div className="min-w-0 empty:hidden lg:order-3 lg:col-span-full">
                    <ProductPricing product={product} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </CmsSection>
  );
}
