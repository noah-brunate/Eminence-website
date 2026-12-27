import { CmsSection } from "@/components/cms-section";
import { useSiteCopy } from "@/lib/site-content";
import React from "react";
import { useListCapabilities } from "@workspace/api-client-react";
import { Reveal, StaggerChildren } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Code,
  Smartphone,
  Layout,
  Cpu,
  GitMerge,
  FastForward,
  ArrowRight,
} from "lucide-react";

export default function SoftwareSolutions() {
  const copy = useSiteCopy("services-software-solutions");

  const { data: capabilities, isPending: capabilitiesLoading, isError: capabilitiesError, refetch: retryCapabilities } = useListCapabilities();
  const capabilityIcons = { Code, Smartphone, Layout, Cpu, GitMerge, FastForward };

  return (
    <div className="w-full">
      {/* Hero */}
      <CmsSection scope="services-software-solutions" sectionKey="section-hero" className="pt-32 pb-24 md:pt-40 md:pb-32 bg-slate-50 dark:bg-slate-950 relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute right-0 bottom-0 w-2/3 h-full opacity-5 pointer-events-none transform translate-x-1/4">
          <svg
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full fill-primary"
          >
            <path
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,89.1,-0.5C88.1,15.3,83.6,30.6,75.4,43.6C67.2,56.6,55.3,67.3,41.7,75.2C28.1,83.2,14.1,88.4,-0.4,89.1C-14.9,89.8,-29.8,86.1,-43.3,78.2C-56.8,70.3,-68.8,58.3,-76.4,44.2C-84.1,30.1,-87.4,15,-85.7,0.9C-84.1,-13.2,-77.4,-26.4,-69.3,-38.3C-61.1,-50.2,-51.5,-60.8,-39.8,-69.1C-28.1,-77.4,-14,-83.5,0.7,-84.8C15.5,-86.1,30.7,-83.7,44.7,-76.4Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent px-3 py-1 text-sm font-medium mb-6">
                {copy("013", "Custom Development")}
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight">
                {copy("014", "Software that ")}
                <span className="text-primary dark:text-accent">
                  {copy("015", "Transforms")}
                </span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed">
                {copy(
                  "016",
                  "We don't just write code. We build elegant, robust, and scalable software solutions that drive real business value and outpace the competition.",
                )}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-primary hover:bg-primary/90 text-white h-14 px-8 text-base shadow-lg shadow-primary/20"
                >
                  <Link href="/contact?service=software#send-message">
                    {copy("017", "Start a Project")}
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </CmsSection>

      {/* Philosophy */}
      <CmsSection scope="services-software-solutions" sectionKey="section-software-services" className="py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal direction="right">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                {copy("018", "Code as Craft")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {copy(
                  "019",
                  "At EMINENCE, we treat software engineering as a discipline requiring immense precision. We abhor bloated codebases and technical debt.",
                )}
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                {copy(
                  "020",
                  "Our process is rooted in modern agile methodologies, test-driven development, and continuous integration. The result? Software that works exactly as intended, is easy to maintain, and scales effortlessly.",
                )}
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-primary pl-4">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    {copy("021", "0%")}
                  </div>
                  <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">
                    {copy("022", "Compromise on Quality")}
                  </div>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    {copy("023", "100%")}
                  </div>
                  <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">
                    {copy("024", "Test Coverage Goal")}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal
              direction="left"
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-slate-900 p-8 flex flex-col font-mono text-sm">
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>

                <div className="text-blue-400 mb-2">
                  {copy("025", "import ")}
                  <span className="text-white">{"{"}</span>
                  {copy("026", " core ")}
                  <span className="text-white">{"}"}</span>
                  {copy("027", " from ")}
                  <span className="text-amber-300">
                    {copy("028", "'@eminence/engine'")}
                  </span>
                  {copy("029", ";")}
                </div>
                <div className="text-blue-400 mb-6">
                  {copy("030", "import ")}
                  <span className="text-white">{"{"}</span>
                  {copy("031", " ScalableArch ")}
                  <span className="text-white">{"}"}</span>
                  {copy("032", " from ")}
                  <span className="text-amber-300">
                    {copy("033", "'@eminence/patterns'")}
                  </span>
                  {copy("034", ";")}
                </div>

                <div className="text-purple-400 mb-2">
                  {copy("035", "export default function ")}
                  <span className="text-yellow-200">
                    {copy("036", "System")}
                  </span>
                  <span className="text-white">
                    {copy("037", "() ")}
                    {"{"}
                  </span>
                </div>

                <div className="pl-4 text-slate-300 mb-2">
                  <span className="text-purple-400">
                    {copy("038", "const")}
                  </span>
                  {copy("039", " architecture = ")}
                  <span className="text-purple-400">
                    {copy("040", "new")}
                  </span>{" "}
                  <span className="text-yellow-200">
                    {copy("041", "ScalableArch")}
                  </span>
                  {copy("042", "();")}
                </div>

                <div className="pl-4 text-slate-300 mb-2">
                  {copy("043", "architecture.")}
                  <span className="text-blue-300">{copy("044", "use")}</span>
                  {copy("045", "(core.")}
                  <span className="text-blue-300">
                    {copy("046", "ResiliencePlugin")}
                  </span>
                  {copy("047", ");")}
                </div>

                <div className="pl-4 text-slate-300 mb-4">
                  {copy("048", "architecture.")}
                  <span className="text-blue-300">
                    {copy("049", "optimize")}
                  </span>
                  {copy("050", "(")}
                  <span className="text-amber-300">
                    {copy("051", "'performance'")}
                  </span>
                  {copy("052", ");")}
                </div>

                <div className="pl-4 text-slate-500 italic mb-2">
                  {copy("053", "// Build for the future, deploy today.")}
                </div>

                <div className="pl-4 text-purple-400">
                  {copy("054", "return ")}
                  <span className="text-white">
                    {copy("055", "architecture.")}
                  </span>
                  <span className="text-blue-300">{copy("056", "build")}</span>
                  <span className="text-white">{copy("057", "();")}</span>
                </div>

                <div className="text-white mt-2">{"}"}</div>

                <div className="mt-auto pt-4 border-t border-slate-800 text-green-400 flex items-center">
                  <span className="mr-2">{copy("058", "~")}</span>
                  {copy("059", " npm run deploy:production")}
                  <span className="ml-2 w-2 h-4 bg-slate-400 animate-pulse"></span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </CmsSection>

      {/* Capabilities */}
      <CmsSection scope="services-software-solutions" sectionKey="section-development-process" className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                {copy("060", "Our Capabilities")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {copy(
                  "061",
                  "Full-stack expertise applied to solve highly specific business problems.",
                )}
              </p>
            </div>
          </Reveal>

          {capabilitiesLoading && (
            <div role="status" aria-label="Loading capabilities" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((key) => <div key={key} className="h-64 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />)}
            </div>
          )}
          {capabilitiesError && (
            <div role="alert" className="text-center">
              <p className="mb-4">Capabilities could not be loaded.</p>
              <Button variant="outline" onClick={() => retryCapabilities()}>Try again</Button>
            </div>
          )}
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities?.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover-elevate transition-all"
              >
                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 text-primary dark:text-accent border border-slate-100 dark:border-slate-700">
                  {React.createElement(capabilityIcons[item.icon] ?? Code, { className: "w-6 h-6" })}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
                <Link
                  href="/contact?service=software#send-message"
                  aria-label={`Get in touch about ${item.title}`}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline dark:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  Get in touch
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </CmsSection>

      {/* Tech Stack Banner */}
      <CmsSection scope="services-software-solutions" sectionKey="section-technology-stack" className="py-20 bg-slate-900 border-y border-slate-800 overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Reveal>
            <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-10">
              {copy("062", "Technologies We Master")}
            </h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
              {/* Minimal text representations instead of logos for styling consistency */}
              <span className="text-2xl font-bold text-white">
                {copy("063", "React / Next.js")}
              </span>
              <span className="text-2xl font-bold text-white">
                {copy("064", "Node / Nest")}
              </span>
              <span className="text-2xl font-bold text-white">
                {copy("065", "Go")}
              </span>
              <span className="text-2xl font-bold text-white">
                {copy("066", "PostgreSQL")}
              </span>
              <span className="text-2xl font-bold text-white">
                {copy("067", "GraphQL")}
              </span>
              <span className="text-2xl font-bold text-white">
                {copy("068", "TypeScript")}
              </span>
            </div>
          </Reveal>
        </div>
      </CmsSection>

      {/* CTA */}
      <CmsSection scope="services-software-solutions" sectionKey="section-call-to-action" className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {copy("069", "Build something extraordinary.")}
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-10">
              {copy(
                "070",
                "Bring us your hardest technical challenges. We'll engineer the solution.",
              )}
            </p>
            <Button
              asChild
              size="lg"
              className="h-14 px-10 rounded-full bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20"
            >
              <Link href="/contact?service=software#send-message">
                {copy("071", "Discuss Your Project")}
              </Link>
            </Button>
          </Reveal>
        </div>
      </CmsSection>
    </div>
  );
}
