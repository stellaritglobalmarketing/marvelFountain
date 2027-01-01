"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Wave from "@/components/Wave";
import type { HeroSlide } from "@/lib/queries";

const INTERVAL = 7000;

// Wide photos fill the slide, keeping the fountain part of each photo in view. Square or tall
// photos would lose most of the fountain that way, so they are shown whole over a blurred copy.
// Which part of each photo to keep when the screen is wider than the photo.
const FOCUS: Record<string, string> = {
  "house-fountain": "object-bottom",
  "floating-park": "object-top",
};
const focusFor = (src: string) => Object.entries(FOCUS).find(([k]) => src.includes(k))?.[1] ?? "object-[center_35%]";

function SlidePhoto({ src, alt, priority }: { src: string; alt: string; priority: boolean }) {
  const [narrow, setNarrow] = useState(false);
  const check = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth) setNarrow(img.naturalWidth / img.naturalHeight < 1.5);
  };
  return (
    <>
      {narrow && <Image src={src} alt="" aria-hidden fill sizes="10vw" className="scale-110 object-cover opacity-70 blur-2xl" />}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={narrow ? "object-contain" : `object-cover ${focusFor(src)}`}
        ref={check}
        onLoad={(e) => check(e.currentTarget)}
      />
    </>
  );
}

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  useEffect(() => {
    // A video slide plays from the start and moves on when it ends; photo slides use the timer
    const v = videos.current[index];
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
      return;
    }
    if (slides.length < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(id);
  }, [index, slides.length]);

  return (
    <section className="relative mt-20 h-[56.25vw] md:h-[max(100svh,56.25vw)] w-full overflow-hidden bg-navy-deep md:mt-0">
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
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                className="h-full w-full object-cover object-[center_80%]"
                src={s.video}
                autoPlay={i === 0}
                loop={slides.length < 2}
                muted
                playsInline
                preload="auto"
                onEnded={() => active && slides.length > 1 && next()}
              />
            ) : (
              <SlidePhoto src={s.image!} alt={s.title} priority={i === 0} />
            )}
          </Link>
        );
      })}

      <Wave variant="hero" className="absolute inset-x-0 -bottom-px z-[2] h-10 max-md:h-7" />
    </section>
  );
}
