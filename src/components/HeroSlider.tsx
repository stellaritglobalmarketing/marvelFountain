"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Wave from "@/components/Wave";
import type { HeroSlide } from "@/lib/queries";

const INTERVAL = 7000;

// Landscape photos fill the slide edge to edge. Square or portrait ones are shown whole, over a
// blurred copy of themselves, because filling the slide would cut off most of the fountain.
function SlidePhoto({ src, alt, priority }: { src: string; alt: string; priority: boolean }) {
  const [narrow, setNarrow] = useState(false);
  return (
    <>
      {narrow && <Image src={src} alt="" aria-hidden fill sizes="10vw" className="scale-110 object-cover opacity-70 blur-2xl" />}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={narrow ? "object-contain" : "object-cover"}
        ref={(img) => {
          if (img?.complete && img.naturalWidth) setNarrow(img.naturalWidth / img.naturalHeight < 1.4);
        }}
        onLoad={(e) => setNarrow(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight < 1.4)}
      />
    </>
  );
}

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(id);
  }, [index, slides.length]);

  return (
    <section className="relative mt-20 aspect-video w-full overflow-hidden bg-navy-deep md:mt-[82px]">
      {slides.map((s, i) => {
        const active = i === index;
        return (
          // Photo only: the slide title is the link's accessible name, nothing is written over the photo
          <Link
            key={s.title}
            href={s.href}
            aria-label={s.title}
            aria-hidden={!active}
            tabIndex={active ? undefined : -1}
            className={`absolute inset-0 transition-opacity duration-1000 ${active ? "opacity-100 z-[1]" : "pointer-events-none opacity-0 z-0"}`}
          >
            {s.video ? (
              <video className="h-full w-full object-cover" src={s.video} autoPlay loop muted playsInline />
            ) : (
              <SlidePhoto src={s.image!} alt={s.title} priority={i === 0} />
            )}
          </Link>
        );
      })}

      <Wave variant="hero" className="absolute inset-x-0 -bottom-px z-[2] h-10 max-md:h-7" />
      <div className="absolute bottom-12 left-1/2 z-[3] flex w-full max-w-[1240px] -translate-x-1/2 gap-2.5 px-7 max-md:bottom-8 max-md:px-4">
        {slides.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            className="relative h-[3px] w-14 cursor-pointer overflow-hidden rounded-full bg-white/25"
          >
            {i === index && (
              <span
                key={index}
                className="absolute inset-y-0 left-0 bg-gold"
                style={{ animation: `slideProgress ${INTERVAL}ms linear forwards` }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
