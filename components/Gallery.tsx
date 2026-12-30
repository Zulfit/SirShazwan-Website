"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const category = activeCategory === null ? null : site.gallery[activeCategory];
  const images = category?.images ?? [];

  useEffect(() => {
    if (activeCategory === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCategory(null);
      }
      if (event.key === "ArrowRight") {
        setActiveImage((index) => (index + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveImage((index) => (index - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeCategory, images.length]);

  return (
    <section id="gallery" className="scroll-mt-24 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-sm uppercase tracking-[0.22em] text-gold">Gallery</p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight text-navy sm:text-4xl">
          Classes, seminars, and Add Math lessons
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Open a card to browse photos from Add Mathematics lessons, classroom
          teaching, and seminars.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {site.gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveCategory(index);
                setActiveImage(0);
              }}
              className="group overflow-hidden rounded-2xl border border-line bg-paper text-left"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-navy-deep sm:aspect-[4/3]">
                <Image
                  src={item.cover}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-start justify-between gap-3 px-4 py-4">
                <div>
                  <h3 className="font-serif text-xl text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {item.images.length} photos
                  </p>
                </div>
                <span className="mt-1 text-sm text-gold">View</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {category ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={category.title}
          onClick={() => setActiveCategory(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full border border-paper/20 px-3 py-1.5 text-sm text-paper"
            onClick={() => setActiveCategory(null)}
          >
            Close
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-paper/20 bg-navy/70 px-3 py-2 text-paper sm:left-6"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((index) => (index - 1 + images.length) % images.length);
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <figure
            className="relative flex max-h-[86vh] w-full max-w-3xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[72vh] w-full">
              <Image
                src={images[activeImage].src}
                alt={images[activeImage].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-paper/80">
              {category.title} · {activeImage + 1} / {images.length}
            </figcaption>
          </figure>
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-paper/20 bg-navy/70 px-3 py-2 text-paper sm:right-6"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((index) => (index + 1) % images.length);
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      ) : null}
    </section>
  );
}
