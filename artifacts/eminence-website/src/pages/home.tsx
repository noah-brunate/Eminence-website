import { LiveProducts } from "@/components/live-products";
import { HomeProcess, HomeFaq, HomeQuickContact } from "@/components/home-enquiries";
import { CmsSection } from "@/components/cms-section";
import { useSiteCopy } from "@/lib/site-content";
import React from "react";
import { motion } from "framer-motion";
import { Reveal, StaggerChildren } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  useGetStats,
  useListProducts,
  useListTestimonials,
  useListBlogPosts,
  type Product,
} from "@workspace/api-client-react";
import {
  ArrowRight,
  Server,
  Code,
  Building,
  Cpu,
  Star,
  Quote,
} from "lucide-react";

const AnimatedCounter = ({
  value,
  label,
}: {
  value: number;
  label: string;
}) => {
  const copy = useSiteCopy("home");

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover-elevate">
      <div className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-2 font-mono tracking-tight">
        {value.toLocaleString()}
        <span className="text-accent">{copy("001", "+")}</span>
      </div>
      <div className="text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-sm">
        {label}
      </div>
    </div>
  );
};

function FeaturedProductCard({
  product,
  duplicate = false,
}: {
  product: Product;
  duplicate?: boolean;
}) {
  const copy = useSiteCopy("home");

  return (
    <Link
      href={`/products/${product.slug}`}
      tabIndex={duplicate ? -1 : undefined}
      className="block group w-[85vw] max-w-[400px] sm:w-[350px] md:w-[400px] flex-none"
    >
      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 h-full flex flex-col hover-elevate transition-all hover:border-accent/50">
        {product.screenshots?.[0] && (
          <img
            src={product.screenshots[0]}
            alt={`${product.name} screenshot`}
            loading="lazy"
            className="mb-6 aspect-video w-full rounded-2xl object-cover"
          />
        )}
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 bg-primary dark:bg-primary text-white rounded-xl flex items-center justify-center font-bold text-xl">
            {product.name.substring(0, 2)}
          </div>
          {product.status && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                product.status.toLowerCase() === "live"
                  ? "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400"
                  : product.status.toLowerCase() === "beta"
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                    : "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {product.status}
            </span>
          )}
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {product.name}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 mb-6 flex-1 line-clamp-2">
          {product.tagline}
        </p>
        <div className="flex items-center text-accent font-medium group-hover:underline">
          {copy("029", "Explore product")}{" "}
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const copy = useSiteCopy("home");

  const { data: stats, isLoading: statsLoading } = useGetStats();
  const { data: products, isLoading: productsLoading } = useListProducts();
  const { data: testimonials, isLoading: testimonialsLoading } =
    useListTestimonials();
  const { data: blogPosts, isLoading: blogLoading } = useListBlogPosts();

  const serviceCards = [
    {
      href: "/services/software-solutions",
      image: "/services/software-960.webp",
      imageSrcSet: "/services/software-480.webp 480w, /services/software-960.webp 960w, /services/software-1536.webp 1536w",
      imageAlt: "Software development workspace",
      icon: Code,
      iconStyle: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent",
      title: copy("014", "Software Solutions"),
      description: copy("015", "Replace manual work with custom applications, websites, and connected systems built around your team."),
      action: copy("016", "Learn more"),
      actionStyle: "text-accent",
    },
    {
      href: "/services/cloud-hosting",
      image: "/services/cloud-960.webp",
      imageSrcSet: "/services/cloud-480.webp 480w, /services/cloud-960.webp 960w, /services/cloud-1536.webp 1536w",
      imageAlt: "Cloud server infrastructure",
      icon: Server,
      iconStyle: "bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400",
      title: copy("017", "Cloud Hosting"),
      description: copy("018", "Keep your applications running with cloud hosting, migration planning, and infrastructure management."),
      action: copy("019", "Learn more"),
      actionStyle: "text-teal-600 dark:text-teal-400",
    },
    {
      href: "/services/consultancy",
      image: "/services/consultancy-960.webp",
      imageSrcSet: "/services/consultancy-480.webp 480w, /services/consultancy-960.webp 960w, /services/consultancy-1536.webp 1536w",
      imageAlt: "Technology consultants collaborating",
      icon: Building,
      iconStyle: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
      title: copy("020", "Consultancy"),
      description: copy("021", "Make informed technology decisions with architecture reviews, technical guidance, and a practical delivery roadmap."),
      action: copy("022", "Learn more"),
      actionStyle: "text-amber-600 dark:text-amber-400",
    },
    {
      href: "/products",
      image: "/services/products-960.webp",
      imageSrcSet: "/services/products-480.webp 480w, /services/products-960.webp 960w, /services/products-1536.webp 1536w",
      imageAlt: "Digital products on connected devices",
      icon: Cpu,
      iconStyle: "bg-accent/10 text-accent dark:bg-accent/20 dark:text-blue-400",
      title: copy("023", "Proprietary Products"),
      description: copy("024", "Access our suite of internal tools and SaaS products designed to accelerate development and deployment."),
      action: copy("025", "View portfolio"),
      actionStyle: "text-accent dark:text-blue-400",
    },
  ];



  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <CmsSection scope="home" sectionKey="section-hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary dark:bg-slate-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-accent opacity-20 blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20 mt-10">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white backdrop-blur-md mb-8">
                <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
                {copy("002", "Technology that works for your business")}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                {copy("003", "Build better systems. ")}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-blue-400 to-teal-400">
                  {copy("004", "Move your business forward.")}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                {copy(
                  "005",
                  "Custom software, dependable cloud hosting, and practical technology advice to simplify your operations and support your growth.",
                )}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-14 px-8 rounded-full text-base bg-accent hover:bg-accent/90 text-white w-full sm:w-auto shadow-lg shadow-accent/25"
                >
                  <Link href="/contact#send-message">{copy("006", "Discuss Your Project")}</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 rounded-full text-base border-white/20 text-white hover:bg-white/10 w-full sm:w-auto backdrop-blur-sm bg-white/5"
                >
                  <a href="#services">{copy("007", "Our Services")}</a>
                </Button>
              </div>
            </Reveal>
            <HomeQuickContact />
          </div>
        </div>

        {/* Animated wave bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-10"></div>
      </CmsSection>

      {/* Stats Bar */}
      <CmsSection scope="home" sectionKey="section-stats" className="py-12 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          {statsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl"
                ></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <AnimatedCounter
                value={stats?.clientsServed || 500}
                label={copy("008", "Clients Served")}
              />
              <AnimatedCounter
                value={stats?.projectsDelivered || 1200}
                label={copy("009", "Projects Delivered")}
              />
              <AnimatedCounter
                value={stats?.teamSize || 150}
                label={copy("010", "Engineers")}
              />
              <AnimatedCounter
                value={stats?.countriesReached || 30}
                label={copy("011", "Countries")}
              />
            </div>
          )}
        </div>
      </CmsSection>

      {/* Services Overview */}
      <CmsSection scope="home" sectionKey="section-services-overview"
        id="services"
        className="scroll-mt-20 py-24 bg-slate-50 dark:bg-slate-900/50"
      >
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
                {copy("012", "Core Services")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {copy(
                  "013",
                  "End-to-end technical excellence spanning custom development, robust infrastructure, and strategic advisory.",
                )}
              </p>
            </Reveal>
          </div>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover-elevate hover:border-accent/40 dark:border-slate-800 dark:bg-slate-900"
                >
                  <img
                    src={card.image}
                    srcSet={card.imageSrcSet}
                    sizes="(min-width: 1536px) 360px, (min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    width={960}
                    height={640}
                    decoding="async"
                    alt={card.imageAlt}
                    loading="lazy"
                    className="block h-40 w-full flex-none object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${card.iconStyle}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-slate-900 transition-colors group-hover:text-accent dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.description}
                    </p>
                    <span className={`flex items-center text-sm font-semibold ${card.actionStyle}`}>
                      {card.action}
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </StaggerChildren>
        </div>
      </CmsSection>

      <HomeProcess />

      {/* Featured Products */}
      <CmsSection scope="home" sectionKey="section-featured-products" className="py-24 overflow-hidden bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                  {copy("026", "Featured Products")}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  {copy(
                    "027",
                    "Tools engineered by our team to solve complex industry challenges.",
                  )}
                </p>
              </div>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/products">{copy("028", "View All Products")}</Link>
              </Button>
            </div>
          </Reveal>

          {productsLoading ? (
            <div className="flex gap-6 overflow-hidden">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="min-w-[300px] md:min-w-[400px] h-[250px] bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse"
                ></div>
              ))}
            </div>
          ) : (
            Array.isArray(products) && products.length > 0 ? (
              <div className="featured-products-viewport -mx-4 px-4 overflow-hidden" aria-label="Featured products">
                <div className="featured-products-track">
                  <div className="featured-products-set">
                    {products.slice(0, 4).map((product) => (
                      <FeaturedProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <div className="featured-products-set featured-products-copy" aria-hidden="true">
                    {products.slice(0, 4).map((product) => (
                      <FeaturedProductCard key={product.id} product={product} duplicate />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-slate-500 dark:text-slate-400 text-center w-full py-16">
                {copy("030", "No products available at the moment.")}
              </div>
            )
          )}
        </div>
      </CmsSection>

      <LiveProducts products={products} isLoading={productsLoading} />

      {/* Testimonials highlight */}
      <CmsSection scope="home" sectionKey="section-testimonials" className="py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                {copy("031", "Trusted by Leaders")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                {copy(
                  "032",
                  "Don't just take our word for it. Here's what our clients have to say about working with EMINENCE.",
                )}
              </p>
            </div>
          </Reveal>

          {testimonialsLoading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-64 bg-white dark:bg-slate-800 rounded-3xl animate-pulse"
                ></div>
              ))}
            </div>
          ) : (
            <StaggerChildren className="grid md:grid-cols-3 gap-6">
              {testimonials?.slice(0, 3).map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative"
                >
                  <Quote className="w-10 h-10 text-slate-100 dark:text-slate-800 absolute top-6 right-6" />
                  <div className="flex items-center gap-1 text-amber-500 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < testimonial.rating ? "fill-current" : "text-slate-300"}`}
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-8 italic relative z-10 font-serif leading-relaxed text-lg">
                    {copy("033", '"')}
                    {testimonial.quote}
                    {copy("034", '"')}
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-slate-500 dark:text-slate-400">
                      {testimonial.clientName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {testimonial.clientName}
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        {testimonial.role}
                        {copy("035", ", ")}
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          )}
        </div>
      </CmsSection>

      {/* Blog Preview */}
      <CmsSection scope="home" sectionKey="section-blog-preview" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                  {copy("036", "Engineering Insights")}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  {copy(
                    "037",
                    "Latest thoughts, case studies, and technical deep-dives from our team.",
                  )}
                </p>
              </div>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/blog">{copy("038", "Read Our Blog")}</Link>
              </Button>
            </div>
          </Reveal>

          {blogLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-80 bg-slate-100 dark:bg-slate-800 rounded-3xl animate-pulse"
                ></div>
              ))}
            </div>
          ) : (
            <StaggerChildren className="grid md:grid-cols-3 gap-8">
              {blogPosts?.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col h-full"
                >
                  <div className="flex-1 bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover-elevate transition-all h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent rounded-full text-xs font-semibold tracking-wide uppercase">
                        {post.category}
                      </span>
                      <span className="text-slate-400 text-sm">
                        {new Date(post.publishedAt).toLocaleDateString(
                          undefined,
                          { month: "short", day: "numeric" },
                        )}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-accent transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto flex items-center text-sm font-medium text-slate-900 dark:text-white pt-6 border-t border-slate-200 dark:border-slate-800">
                      {copy("039", "Read article")}{" "}
                      <ArrowRight className="w-4 h-4 ml-2 text-accent group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </StaggerChildren>
          )}
        </div>
      </CmsSection>

      <HomeFaq />

      {/* CTA Banner */}
      <CmsSection scope="home" sectionKey="section-call-to-action" className="py-24 relative overflow-hidden bg-primary dark:bg-primary">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              {copy("040", "Ready to scale your infrastructure?")}
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto font-light">
              {copy(
                "041",
                "Partner with EMINENCE to build, scale, and optimize your technical operations.",
              )}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="h-14 px-8 rounded-full text-base bg-white text-primary hover:bg-slate-100 w-full sm:w-auto"
              >
                <Link href="/contact#send-message">{copy("042", "Talk to an Expert")}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 px-8 rounded-full text-base border-white/30 text-white hover:bg-white/10 w-full sm:w-auto bg-transparent"
              >
                <Link href="/services/consultancy">
                  {copy("043", "Book Consultation")}
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </CmsSection>
    </div>
  );
}
