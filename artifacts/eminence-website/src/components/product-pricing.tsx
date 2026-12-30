import type { Product } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Check, MessageSquare } from "lucide-react";

export function ProductPricing({ product }: { product: Product }) {
  if (product.status.trim().toLowerCase() !== "live" || product.pricingVisibility !== "Shown") return null;
  const cards = product.pricingDisplay === "Cards";
  const plans = [
    { name: product.plan1Name, price: product.plan1Price, features: product.plan1Features },
    { name: product.plan2Name, price: product.plan2Price, features: product.plan2Features },
    { name: product.plan3Name, price: product.plan3Price, features: product.plan3Features },
  ];
  if (cards ? plans.some(plan => !plan.name?.trim() || !plan.price?.trim()) : !product.price?.trim()) return null;
  const contact = (label: string) => (
    <Link href="/contact?service=products#send-message" className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300">
      <MessageSquare className="h-4 w-4" aria-hidden="true" />{label}
    </Link>
  );
  return (
    <section aria-label={`${product.name} pricing`} className="mt-2 border-t border-slate-200 pt-8 dark:border-slate-800">
      <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">Pricing</h4>
      {cards ? (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-6">
          {plans.map((plan, index) => (
            <div key={index} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-950/50 sm:p-8">
              <h5 className="break-words text-xl font-semibold text-slate-900 dark:text-white">{plan.name}</h5>
              <p className="mt-5 min-h-20 whitespace-pre-line break-words text-3xl font-bold tracking-tight text-teal-700 dark:text-teal-300">{plan.price}</p>
              <ul className="my-6 flex-1 space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                {plan.features?.map((feature, i) => <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" /><span className="min-w-0 break-words">{feature}</span></li>)}
              </ul>
              {contact("Get in touch")}
            </div>
          ))}
        </div>
      ) : (
        <>
          <p className="whitespace-pre-line break-words text-2xl font-bold text-slate-900 dark:text-white">{product.price}</p>
          {product.pricingDetails?.trim() && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-400">{product.pricingDetails}</p>}
          {contact("Ask about pricing")}
        </>
      )}
    </section>
  );
}
