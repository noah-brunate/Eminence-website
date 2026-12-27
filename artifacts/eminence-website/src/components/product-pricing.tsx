import type { Product } from "@workspace/api-client-react";
import { Link } from "wouter";
import { MessageSquare } from "lucide-react";

export function ProductPricing({ product }: { product: Product }) {
  if (product.status.trim().toLowerCase() !== "live" ||
      product.pricingVisibility !== "Shown" || !product.price?.trim()) return null;

  return (
    <section aria-label={`${product.name} pricing`} className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-900 dark:bg-teal-950/30">
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">Pricing</h4>
      <p className="whitespace-pre-line break-words text-2xl font-bold text-slate-900 dark:text-white">{product.price}</p>
      {product.pricingDetails?.trim() && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-400">{product.pricingDetails}</p>}
      <Link href="/contact?service=products#send-message" className="mt-4 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-teal-300">
        <MessageSquare className="h-4 w-4" aria-hidden="true" />Ask about pricing
      </Link>
    </section>
  );
}
