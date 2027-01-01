"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type Project = { place: string; title: string; image: string };

const ease = [0.16, 1, 0.3, 1] as const;

// The in-view trigger sits on the unclipped tile; these variants cascade to its children
// (a fully clipped element never registers as intersecting).
const curtain: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: (i: number) => ({ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, delay: i * 0.12, ease } }),
};
const zoomOut: Variants = {
  hidden: { scale: 1.3 },
  show: (i: number) => ({ scale: 1, transition: { duration: 1.6, delay: i * 0.12, ease } }),
};

export default function ProjectsSpotlight({ projects }: { projects: Project[] }) {
  // Photos only: a click opens the project photo full-screen
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + projects.length) % projects.length)),
    [projects.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open === null ? null : projects[open];

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:h-[32vw] lg:max-h-[520px]">
        {projects.map((p, i) => (
          <motion.div
            key={p.image}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="group relative h-[70vw] sm:h-[45vw] lg:h-full lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(.16,1,.3,1)] lg:hover:flex-[2]"
          >
            <motion.div custom={i} variants={curtain} className="absolute inset-0 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${p.title}`}
                className="absolute inset-0 block w-full cursor-zoom-in"
              >
                <motion.div custom={i} variants={zoomOut} className="absolute inset-0">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 30vw"
                    className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.08]"
                  />
                </motion.div>
                {/* light sweep on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-[left] duration-[1100ms] ease-out group-hover:left-[150%]"
                />
              </button>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-md sm:p-10"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <motion.div
              key={current.image}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease }}
              className="relative h-[82vh] w-full max-w-[1200px]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.image} alt={current.title} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={22} />
            </button>
            {projects.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-navy-deep shadow-[0_10px_25px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 sm:left-6"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-navy-deep shadow-[0_10px_25px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 sm:right-6"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
