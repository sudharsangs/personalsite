"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ImageDetail } from "@/types/projects";

export default function ProjectCarousel({
  images,
  label = "Product tour",
  compact = false,
}: {
  images: ImageDetail[];
  label?: string;
  compact?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const show = (index: number) => {
    setActiveIndex((index + images.length) % images.length);
  };

  if (images.length === 0) return null;

  const activeImage = images[activeIndex];

  return (
    <section
      className={compact ? "h-full" : "mb-16"}
      aria-roledescription="carousel"
      aria-label={`${label}: FactoStack interface screens`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") show(activeIndex - 1);
        if (event.key === "ArrowRight") show(activeIndex + 1);
        if (event.key === "Home") show(0);
        if (event.key === "End") show(images.length - 1);
      }}
    >
      <div className={`overflow-hidden bg-slate-950 ${compact ? "h-full" : "rounded-2xl border border-primary/20 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.65)]"}`}>
        <div
          className={`relative w-full select-none ${compact ? "h-full min-h-64" : "aspect-[3/2] sm:aspect-[16/10]"}`}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const distance = event.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(distance) > 50) show(activeIndex + (distance < 0 ? 1 : -1));
            touchStartX.current = null;
          }}
        >
          {images.map((image, index) => (
            <Image
              key={image.url}
              src={image.url}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 1152px"
              className={`object-cover object-top transition-opacity duration-500 ${
                index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-hidden={index !== activeIndex}
            />
          ))}

          <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent text-white ${compact ? "px-4 pb-4 pt-12" : "px-4 pb-4 pt-16 sm:px-6 sm:pb-6"}`}>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-blue-300">
                {label} · {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </p>
              {activeImage.caption && !compact && (
                <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-slate-100 sm:text-base">
                  {activeImage.caption}
                </p>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => show(activeIndex - 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-950/70 text-white backdrop-blur hover:bg-white hover:text-slate-950"
                aria-label="Show previous FactoStack screen"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => show(activeIndex + 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-950/70 text-white backdrop-blur hover:bg-white hover:text-slate-950"
                aria-label="Show next FactoStack screen"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={compact ? "sr-only" : "mt-4 grid grid-cols-5 gap-2 sm:gap-3"} role="group" aria-label="Choose a FactoStack screen">
        {images.map((image, index) => (
          <button
            key={image.url}
            type="button"
            onClick={() => show(index)}
            className={`relative aspect-[3/2] overflow-hidden rounded-md border-2 bg-muted transition sm:rounded-lg ${
              index === activeIndex
                ? "border-primary ring-2 ring-primary/20"
                : "border-transparent opacity-65 hover:opacity-100"
            }`}
            aria-label={`Show slide ${index + 1}: ${image.alt}`}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            <Image src={image.url} alt="" fill sizes="20vw" className="object-cover object-top" />
          </button>
        ))}
      </div>
    </section>
  );
}
