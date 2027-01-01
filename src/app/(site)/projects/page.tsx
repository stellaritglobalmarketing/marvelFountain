import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import ProjectsSpotlight from "@/components/ProjectsSpotlight";
import PhotoGallery from "@/components/PhotoGallery";
import { getBlocks, getPhotosInCategory, getProjects } from "@/lib/queries";
import { ArrowRight, CirclePlay, Image as ImageIcon } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects | Marvel Fountains" };

export default async function ProjectsPage() {
  const [stats, projects, completed] = await Promise.all([
    getBlocks("projects_stats"),
    getProjects(),
    getPhotosInCategory("Completed Projects"),
  ]);

  return (
    <>
      <Header title="Projects" />
      <PageHero
        bright
        imageClass="object-[right_center]"
        heightClass="md:min-h-[calc(26.75vw+40px)]"
        title="Projects"
        image="/media/hero/projects-show.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section data-sec="projects-intro" className="px-7 max-md:px-4 pt-14 pb-20 max-md:py-14">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-0">
          <Reveal className="lg:border-r lg:border-line lg:pr-12">
            <h3 className="text-[clamp(24px,2.3vw,32px)] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">
              A showcase of fountain projects spanning residential, hospitality, commercial and public developments,
              delivered by Marvel Fountains across India.
            </h3>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-3 divide-x divide-line lg:pl-6">
            {stats.map((s) => (
              <div key={s.title} className="px-4 text-center max-sm:px-2">
                <div className="text-[clamp(40px,5vw,76px)] leading-none font-extrabold tracking-[-0.02em] text-gold-ink">{s.value}</div>
                <div className="mt-3 text-[clamp(14px,1.4vw,21px)] font-semibold text-ink">{s.title.replace(/\b(?!of\b)\w/g, (c) => c.toUpperCase())}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-sec="projects-featured" className="bg-sand pt-24 pb-6">
        <Reveal className="mx-auto mb-10 w-full max-w-[1240px] px-7 max-md:px-4">
          <h2 className="text-[24px] font-normal tracking-[-0.016em] text-ink">
            <strong className="font-semibold">Featured</strong>{" "}
            <span className="text-ink italic">Installations</span>
          </h2>
        </Reveal>
        <ProjectsSpotlight projects={projects} />
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 px-4 py-10">
          <Link href="/gallery#photos" className="group inline-flex items-center gap-3.5 px-2 py-2 text-[22px] font-bold tracking-[-0.01em] text-ink transition-colors hover:text-gold-ink max-sm:text-[18px]">
            <ImageIcon size={34} strokeWidth={1.6} className="text-gold" />
            Photo Gallery
            <ArrowRight size={24} strokeWidth={2} className="text-gold transition-transform group-hover:translate-x-1" />
          </Link>
          <span aria-hidden className="h-10 w-px bg-cyan/40 max-sm:hidden" />
          <Link href="/gallery#videos" className="group inline-flex items-center gap-3.5 px-2 py-2 text-[22px] font-bold tracking-[-0.01em] text-ink transition-colors hover:text-gold-ink max-sm:text-[18px]">
            <CirclePlay size={34} strokeWidth={1.6} className="text-gold" />
            Watch Project Videos
            <ArrowRight size={24} strokeWidth={2} className="text-gold transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* All completed projects (photos managed under Photo Gallery → "Completed Projects") */}
      {completed.length > 0 && (
        <section data-sec="projects-all" className="bg-page px-7 py-24 max-md:px-4 max-md:py-16">
          <div className="mx-auto max-w-[1240px]">
            <Reveal className="mx-auto mb-10 max-w-[760px] text-center">
              <div className="flex items-center justify-center gap-3.5 mb-4.5 text-gold-ink text-[15px] font-semibold tracking-[4px] uppercase before:content-[''] before:w-12 before:h-px before:bg-gold">
                Projects Completed
              </div>
              <h2 className="text-[clamp(28px,4vw,42px)] max-md:text-[44px] max-md:leading-[1.02] max-md:tracking-[-0.035em] font-bold text-ink font-serif">Our Projects Across India</h2>
            </Reveal>
            <PhotoGallery photos={completed} categories={[]} showTabs={false} />
          </div>
        </section>
      )}

      <CtaSection />
      <Footer />
    </>
  );
}
