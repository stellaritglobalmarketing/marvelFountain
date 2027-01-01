"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ name, thumbs }: { name: string; thumbs: string[] }) {
  const [active, setActive] = useState(thumbs[0] ?? "/logo.png");
  // The frame takes the photo's own shape, so it is never cropped, stretched or padded.
  // Height is capped to the screen (thumbnails stay visible); a tall photo just gets narrower.
  const [ratio, setRatio] = useState(4 / 3);

  return (
    <div>
      <div
        className="relative mx-auto max-w-full overflow-hidden rounded-2xl bg-navy-deep max-md:rounded-none"
        style={{ aspectRatio: ratio, width: `min(100%, calc(max(100svh - 300px, 320px) * ${ratio}))` }}
      >
        <Image
          src={active}
          alt={name}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
          priority
          onLoad={(e) => {
            const r = e.currentTarget.naturalWidth / e.currentTarget.naturalHeight;
            if (r) setRatio(r);
          }}
        />
      </div>
      <div className={`grid gap-2.5 mt-2.5 max-md:px-4 max-md:gap-2 ${thumbs.length > 8 ? "grid-cols-5 sm:grid-cols-6" : "grid-cols-4"}`}>
        {thumbs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-lg transition-all ${
              active === t ? "opacity-100 ring-2 ring-gold" : "opacity-60 hover:opacity-100"
            }`}
            aria-label={`Thumbnail ${i + 1}`}
          >
            <Image src={t} alt={`Thumbnail ${i + 1}`} fill sizes="150px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
