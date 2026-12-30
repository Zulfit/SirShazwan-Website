"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export function Results() {
  const slides = site.results.slides;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = useCallback(
    (next: number) => {
      const node = scrollerRef.current;
      if (!node) return;
      const clamped = (next + slides.length) % slides.length;
      const child = node.children[clamped] as HTMLElement | undefined;
      child?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setIndex(clamped);
    },
    [slides.length],
  );

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    const onScroll = () => {
      const children = Array.from(node.children) as HTMLElement[];
      const center = node.scrollLeft + node.clientWidth / 2;
      let closest = 0;
      let distance = Number.POSITIVE_INFINITY;
      children.forEach((child, childIndex) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const nextDistance = Math.abs(childCenter - center);
        if (nextDistance < distance) {
          distance = nextDistance;
          closest = childIndex;
        }
      });
      setIndex(closest);
    };

    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="results" className="scroll-mt-24 bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-sm uppercase tracking-[0.22em] text-gold-soft">
          Results &amp; testimoni
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight sm:text-4xl">
          {site.results.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-paper/75">{site.results.blurb}</p>

        <div className="relative mt-10">
          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((slide, slideIndex) => (
              <figure
                key={slide.src}
                className="w-[78%] shrink-0 snap-center overflow-hidden rounded-2xl border border-paper/10 bg-navy-deep sm:w-[46%] lg:w-[31%]"
              >
                <div className="relative aspect-[9/16] bg-navy-deep">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 78vw"
                    className="object-contain"
                    priority={slideIndex < 3}
                  />
                </div>
              </figure>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => scrollToIndex(index - 1)}
              className="rounded-full border border-paper/20 px-4 py-2 text-sm text-paper transition hover:border-gold hover:text-gold-soft"
            >
              Previous
            </button>
            <p className="text-sm text-paper/60">
              {index + 1} / {slides.length}
            </p>
            <button
              type="button"
              onClick={() => scrollToIndex(index + 1)}
              className="rounded-full border border-paper/20 px-4 py-2 text-sm text-paper transition hover:border-gold hover:text-gold-soft"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
