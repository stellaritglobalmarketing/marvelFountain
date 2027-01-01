import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import CategoryTile from "@/components/CategoryTile";
import { getCategories } from "@/lib/queries";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Our Products | Marvel Fountains" };

const underlined =
  "relative inline-block italic text-cyan max-md:inline max-md:not-italic max-md:after:hidden transition-colors hover:text-cyan-deep after:absolute after:left-0 after:-bottom-0.5 after:h-[3px] after:w-full after:bg-gold after:transition-[width] after:duration-500 hover:after:w-0";

export default async function ProductsPage() {
  const categories = await getCategories();

  return (
    <>
      <Header title="Products" />
      <PageHero
        bright
        imageClass="object-[right_center]"
        heightClass="md:min-h-[calc(26.75vw+40px)]"
        title="Products"
        intro="Marvel offers a complete range of fountains for gardens, homes, hotels, lakes and public spaces."
        image="/media/hero/products-show.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      {/* Statement */}
      <section data-sec="products-intro" className="px-7 pt-10 pb-24 max-md:px-4 max-md:py-20">
        <Reveal className="mx-auto max-w-[1240px]">
          <h3 className="max-w-[1240px] text-[clamp(24px,3.2vw,38px)] font-bold font-serif leading-[1.35] text-ink max-md:text-[34px] max-md:font-normal max-md:leading-[1.2] max-md:tracking-[-0.025em]">
            We manufacture{" "}
            <a href="#range" className={underlined}>
              musical, floating &amp; laminar fountains
            </a>
            , spectacular{" "}
            <a href="#range" className={underlined}>
              laser &amp; mist shows
            </a>{" "}
            and complete{" "}
            <a href="#custom" className={underlined}>
              custom installations
            </a>
            .
          </h3>
          <p className="mt-6 max-w-[760px] text-[19px] leading-relaxed font-light text-muted max-md:mt-10 max-md:text-[18px]">
            Our products are built using high-grade materials, weather-resistant finishes and quality components,
            with a focus on durability and reliable performance.
          </p>
        </Reveal>
        {/* Mobile: Fontana-style rounded link cards */}
        <div className="mt-14 flex flex-col gap-3 md:hidden">
          {categories.filter((g) => g.collections.length > 0).map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.06}>
              <a
                href={`#${g.slug}`}
                className="flex min-h-[70px] items-center justify-between rounded-[26px] bg-paper px-6 text-[19px] font-medium tracking-[-0.01em] text-ink transition-colors active:bg-navy-light"
              >
                {g.name}
                <span className="text-[13px] font-normal text-muted">{g.collections.length}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Category groups */}
      {categories.filter((g) => g.collections.length > 0).map((g) => (
        <section data-sec="products-groups" key={g.slug} id={g.slug} className="scroll-mt-24 px-7 pb-20 max-md:scroll-mt-16 max-md:px-4">
          <Reveal className="mx-auto mb-8 flex max-w-[1240px] items-end justify-between gap-6 max-md:flex-col-reverse max-md:items-start max-md:gap-3">
            <h2 className="text-[clamp(24px,3vw,32px)] font-bold font-serif text-ink max-md:text-[40px] max-md:leading-[1.05] max-md:tracking-[-0.035em]">{g.name}</h2>
          </Reveal>
          <div
            className={`mx-auto grid max-w-[1240px] grid-cols-2 gap-4 max-md:gap-3 ${
              g.collections.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-2"
            }`}
          >
            {g.collections.map((t, i) => (
              <CategoryTile
                key={t.title}
                index={i}
                title={t.title}
                subtitle={t.subtitle}
                href={t.href}
                image={t.image}
                className={g.collections.length > 2 ? "aspect-square lg:aspect-[4/3]" : "aspect-square lg:aspect-[16/10]"}
              />
            ))}
          </div>
        </section>
      ))}

      <CtaSection />
      <Footer />
    </>
  );
}
