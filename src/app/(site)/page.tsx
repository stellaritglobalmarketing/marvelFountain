import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import ProjectsSpotlight from "@/components/ProjectsSpotlight";
import ClientsSection from "@/components/ClientsSection";
import TestimonialSlider from "@/components/TestimonialSlider";
import CountUp from "@/components/CountUp";
import {
  getBlocks,
  getHeroSlides,
  getHomeCollections,
  getProducts,
  getProjects,
  getSettings,
  getTestimonials,
} from "@/lib/queries";

function SectionHeading({ strong, rest }: { strong: string; rest: string }) {
  return (
    <Reveal className="mx-auto mb-10 w-full max-w-[1240px] px-7 max-md:px-4">
      <h2 className="text-[24px] font-normal tracking-[-0.016em] text-ink max-md:text-[46px] max-md:font-bold max-md:leading-[1.02] max-md:tracking-[-0.035em]">
        <strong className="font-semibold">{strong}</strong>{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-cyan italic max-md:not-italic">{rest}</span>
      </h2>
    </Reveal>
  );
}

export default async function Home() {
  const [slides, categories, stats, missionVision, projects, products, testimonials, settings] = await Promise.all([
    getHeroSlides(),
    getHomeCollections(),
    getBlocks("home_stats"),
    getBlocks("home_mission"),
    getProjects(),
    getProducts(),
    getTestimonials(true),
    getSettings(),
  ]);
  const phones = [settings.contact_phone, settings.contact_phone_2].filter(Boolean) as string[];

  // "Want to create something beautiful?" section — editable in Admin → Contact & Banners.
  const ctaHeading = settings.cta_heading?.trim() || "Want to create something beautiful?";
  const ctaHighlight = settings.cta_highlight?.trim() || (settings.cta_heading?.trim() ? "" : "create");
  const hlAt = ctaHighlight ? ctaHeading.indexOf(ctaHighlight) : -1;
  const ctaLinkRaw = settings.cta_link?.trim() || "";
  const ctaLink = /^(\/|https?:\/\/)/.test(ctaLinkRaw) ? ctaLinkRaw : "/contact";
  const ctaImage = settings.cta_image?.trim() || "/media/products/musical-dancing-fountain-2.jpg";

  return (
    <>
      <Header />
      <HeroSlider slides={slides} />

      {/* Category tiles */}
      <section data-sec="home-tiles" className="mx-auto mt-6 grid max-w-[1600px] grid-cols-2 gap-3 px-3 sm:gap-5 sm:px-5 md:mt-10 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.title} variant="zoom-in" delay={(i % 4) * 0.1}>
          <Link
            href={c.href}
            className="group relative block h-[46vw] overflow-hidden rounded-2xl bg-navy-deep shadow-[0_10px_30px_-12px_rgba(15,42,64,0.35)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.33,1,.68,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-18px_rgba(15,42,64,0.5)] lg:h-[22vw]"
          >
            <Image
              src={c.image}
              alt={c.title}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-[transform,filter] duration-[1400ms] ease-[cubic-bezier(.33,1,.68,1)] group-hover:scale-[1.05] group-hover:saturate-[0.75]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/10 to-transparent" />
            <span className="absolute top-0 left-0 z-[1] p-7 text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white lg:text-[26px] lg:font-semibold transition-colors group-hover:text-gold max-md:p-5">
              {c.title}
            </span>
          </Link>
          </Reveal>
        ))}
        <Reveal variant="zoom-in" delay={(categories.length % 4) * 0.1}>
        <Link
          href="/products"
          className="group relative flex h-[46vw] rounded-2xl border border-line bg-sand transition-[background-color,transform] duration-300 hover:-translate-y-1.5 hover:bg-gold lg:h-[22vw]"
        >
          <span className="p-7 text-[20px] font-medium tracking-[-0.02em] text-ink lg:text-[26px] lg:font-semibold transition-colors group-hover:text-navy-deep max-md:p-5">
            All Products +
          </span>
        </Link>
        </Reveal>
      </section>

      {/* Intro */}
      <section data-sec="home-intro" className="bg-paper px-7 py-28 max-md:px-4 max-md:py-24">
        <div className="mx-auto max-w-[860px]">
          <Reveal>
            <h1 className="mb-8 font-serif text-[clamp(40px,6vw,72px)] font-bold leading-[1.02] max-md:text-[60px] max-md:leading-[1] tracking-[-0.035em] text-ink">
              Marvel{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-cyan">Fountains</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-6 text-[19px] leading-[1.5] font-light text-muted md:text-[22px] max-md:mb-16 max-md:text-[25px] max-md:leading-[1.25] max-md:font-normal max-md:tracking-[-0.02em]">
              <strong className="font-medium text-ink max-md:font-normal">
                One of the leading &amp; largest designers and manufacturers of fountains, based in{" "}
                <span className="max-md:text-transparent max-md:bg-clip-text max-md:bg-gradient-to-r max-md:from-gold max-md:to-cyan">
                  Ahmedabad, Gujarat
                </span>
                .
              </strong>{" "}
              Founded in 1998, we build all types of programmable, architectural, floating, sequential and
              musical fountains — always looking for new creative &amp; innovative solutions for our customers.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-[19px] leading-[1.5] font-light text-muted md:text-[22px] max-md:text-[25px] max-md:leading-[1.25] max-md:font-normal max-md:tracking-[-0.02em]">
              We undertake turnkey jobs — survey, design, supply and installation of all types of fountains, water
              games and musical dancing fountains, to your requirements or our own designs — along with servicing
              &amp; maintenance contracts.
            </p>
          </Reveal>
          {/* Stats like "Since 1998" / "1200+ Projects" — the number counts up, the words become the label */}
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-10 max-md:gap-3">
            {stats.map((s, i) => {
              const m = s.title.match(/^(.*?)(\d+)(\S*)\s*(.*)$/);
              if (!m) return null;
              const [, before, num, suffix, after] = m;
              const to = parseInt(num, 10);
              return (
                <Reveal key={s.title} delay={0.1 + i * 0.1} className="text-center">
                  {before.trim() && (
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-[2px] text-muted">{before.trim()}</div>
                  )}
                  <CountUp
                    to={to}
                    suffix={suffix}
                    grouping={to < 1900 || to > 2100}
                    className="block font-serif text-[clamp(34px,5vw,60px)] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-r from-gold to-cyan"
                  />
                  {after && (
                    <div className="mt-2 text-[11px] font-semibold uppercase tracking-[2px] text-muted">{after}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
          <div className="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-2">
            {missionVision.map((m, i) => (
              <Reveal key={m.title} delay={0.1 + i * 0.1}>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-gold">{m.title}</div>
                <p className="text-[15.5px] font-light leading-relaxed text-muted">{m.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mt-10">
            <Link href="/about" className="arrow-link text-[17px] font-medium text-ink transition-colors hover:text-gold">
              More about us
            </Link>
          </Reveal>
        </div>
      </section>

      <ClientsSection />

      {/* Projects spotlight */}
      <section data-sec="home-projects" className="bg-sand pt-24 pb-6">
        <SectionHeading strong="Projects" rest="Spotlight" />
        <ProjectsSpotlight projects={projects} />
        <div className="text-center">
          <Link
            href="/projects"
            className="arrow-link inline-block px-8 py-10 text-[20px] font-medium text-ink transition-colors hover:text-gold"
          >
            Explore our work
          </Link>
        </div>
      </section>

      {/* Featured products */}
      <section data-sec="home-products" className="py-24">
        <SectionHeading strong="Featured" rest="Products" />
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-3 px-4 sm:gap-6 sm:px-7 lg:grid-cols-3">
          {products.slice(0, 6).map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={(i % 6) * 0.08} />
          ))}
        </div>
      </section>

      {/* Testimonials — hidden until there are reviews */}
      {testimonials.length > 0 && (
        <section data-sec="home-reviews" className="bg-sand py-24">
          <SectionHeading strong="Client" rest="Stories" />
          <TestimonialSlider testimonials={testimonials} />
          <div className="mx-auto mt-8 max-w-[1240px] px-7 max-md:px-4">
            <Link
              href="/reviews"
              className="arrow-link text-[18px] font-medium text-ink transition-colors hover:text-gold"
            >
              Read all reviews
            </Link>
          </div>
        </section>
      )}

      {/* Contact band */}
      <section data-sec="home-cta" className="bg-navy-light px-7 py-24 max-md:px-4 max-md:py-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 max-lg:gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h3 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.025em] text-ink md:text-[54px]">
              {hlAt < 0 ? (
                ctaHeading
              ) : (
                <>
                  {ctaHeading.slice(0, hlAt)}
                  <span className="italic text-cyan-deep">{ctaHighlight}</span>
                  {ctaHeading.slice(hlAt + ctaHighlight.length)}
                </>
              )}
            </h3>
            <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-muted">
              {settings.cta_text?.trim() || "Tell us about your space. We design, build and install the fountain to suit it."}
            </p>
            <Link
              href={ctaLink}
              className="mt-8 inline-block rounded-full bg-gold px-9 py-4 text-[15px] font-semibold text-navy-deep transition-colors hover:bg-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-deep"
            >
              {settings.cta_button?.trim() || "Get in touch"}
            </Link>
            {phones.length > 0 && (
              <ul className="mt-9 flex flex-wrap gap-x-9 gap-y-4 border-t border-line pt-7">
                {phones.map((p) => (
                  <li key={p}>
                    <a
                      href={`tel:${p.replace(/[^\d+]/g, "")}`}
                      className="inline-flex items-center gap-2.5 whitespace-nowrap text-[18px] font-medium text-ink transition-colors hover:text-cyan-deep"
                    >
                      <Phone size={18} strokeWidth={1.75} className="text-cyan-deep" aria-hidden />
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <Reveal variant="zoom-in">
            <Image
              src={ctaImage}
              alt="Marvel Fountains fountain installation"
              width={1430}
              height={806}
              sizes="(max-width: 1024px) 100vw, 640px"
              className="h-auto w-full rounded-3xl"
            />
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
