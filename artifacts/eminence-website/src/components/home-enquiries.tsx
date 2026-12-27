import { Link } from "wouter";
import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import { CmsSection } from "@/components/cms-section";
import { Reveal } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { useSiteCopy } from "@/lib/site-content";

const defaults = {
  "process-heading": "From your first idea to a working solution.",
  "process-intro": "A clear path through discovery, design, development, and launch, with room for your feedback along the way.",
  "process-1-title": "Define the problem",
  "process-1-body": "Tell us what slows your business down. Together, we identify your users, priorities, and what success should look like.",
  "process-2-title": "Shape the solution",
  "process-2-body": "Agree the scope and delivery plan, then review designs or a prototype before development moves forward.",
  "process-3-title": "Build and review",
  "process-3-body": "Develop in focused stages, review progress together, and test the workflows that matter to your business.",
  "process-4-title": "Launch and hand over",
  "process-4-body": "Prepare for deployment, documentation, and team onboarding. Agree ongoing support and improvements around your needs.",
  "faq-heading": "Before we build, a few answers.",
  "faq-intro": "Have a different question? Send us a message and tell us what you have in mind.",
  "faq-1-question": "Can we start with a small project?",
  "faq-1-answer": "Yes. Share your most pressing need and we can discuss a focused first phase, prototype, or technical consultation. Scope, pricing, and timing are agreed before work begins.",
  "faq-2-question": "Can you work with our existing systems?",
  "faq-2-answer": "We can assess your current software, hosting, and integration needs. Recommendations depend on the tools you use, available access, and the changes your business requires.",
  "faq-3-question": "How much will my project cost?",
  "faq-3-answer": "Cost depends on the features, integrations, complexity, and support you need. Send us a brief with your goals, budget range, and preferred timeline so we can discuss a suitable scope and estimate.",
  "faq-4-question": "What happens after launch?",
  "faq-4-answer": "We discuss handover, training, maintenance, and hosting during planning. The support included in your project and any ongoing services are defined in your agreement.",
  "faq-5-question": "Can I try a Beta or Coming Soon product?",
  "faq-5-answer": "Beta products may have limited access and features that are still being refined. Coming Soon products are in development. Use Send Message on the product page to ask about availability and participation.",
  "quick-contact-label": "Send Message",
  "quick-contact-url": "/contact#send-message",
  "quick-contact-note": "Have a project in mind? Send us a message.",
  "faq-contact-label": "Ask us a question"
} as const;
function useHomeCopy() {
  const copy = useSiteCopy("home");
  return (key: keyof typeof defaults) => copy(key, defaults[key]);
}

export function HomeQuickContact() {
  const copy = useHomeCopy();
  const href = copy("quick-contact-url");
  // CMS links must also be safe when rendered outside the editor.
  const valid = /^(tel:\+?[\d()-]+|mailto:[^\s@]+@[^\s@]+\.[^\s@]+|https?:\/\/[^\s]+)$/.test(href);
  if (!valid && href !== "/contact#send-message") return null;
  const ContactLink = href.startsWith("/") ? Link : "a";
  return (
    <div className="mt-7 flex flex-col items-center gap-2 text-sm text-slate-300">
      <p>{copy("quick-contact-note")}</p>
      <ContactLink href={href} className="inline-flex items-center gap-2 rounded-md px-3 py-2 font-semibold text-white underline underline-offset-4 hover:text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
        <MessageSquare className="h-4 w-4" aria-hidden="true" />{copy("quick-contact-label")}
      </ContactLink>
    </div>
  );
}

export function HomeProcess() {
  const copy = useHomeCopy();
  return (
    <CmsSection scope="home" sectionKey="section-delivery-process" id="how-we-work" className="scroll-mt-24 bg-primary py-24 text-white">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-5xl">{copy("process-heading")}</h2>
            <p className="text-lg leading-relaxed text-slate-300">{copy("process-intro")}</p>
          </div>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {([1, 2, 3, 4] as const).map(step => (
            <li key={step} className="rounded-3xl border border-white/15 bg-white/5 p-7">
              <span className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/15 font-mono text-lg text-blue-200">0{step}</span>
              <h3 className="mb-3 text-xl font-semibold">{copy(`process-${step}-title`)}</h3>
              <p className="text-sm leading-7 text-slate-300">{copy(`process-${step}-body`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </CmsSection>
  );
}

export function HomeFaq() {
  const copy = useHomeCopy();
  return (
    <CmsSection scope="home" sectionKey="section-faq" id="faq" className="scroll-mt-24 border-t border-slate-100 bg-slate-50 py-24 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">{copy("faq-heading")}</h2>
          <p className="mb-7 text-lg leading-relaxed text-slate-600 dark:text-slate-400">{copy("faq-intro")}</p>
          <Button asChild className="rounded-full"><Link href="/contact#send-message">{copy("faq-contact-label")}<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button>
        </div>
        <div className="space-y-3">
          {([1, 2, 3, 4, 5] as const).map(item => (
            <details key={item} className="group rounded-2xl border border-slate-200 bg-white open:border-accent/40 dark:border-slate-800 dark:bg-slate-900">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-2xl p-6 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent dark:text-white [&::-webkit-details-marker]:hidden">
                {copy(`faq-${item}-question`)}<ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-slate-600 dark:text-slate-400">{copy(`faq-${item}-answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </CmsSection>
  );
}
