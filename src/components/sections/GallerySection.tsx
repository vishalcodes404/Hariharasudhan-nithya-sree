"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { FloralSectionDivider } from "@/components/Ornaments";

export function GallerySection() {
  const items = WEDDING_CONFIG.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const openLightbox = (idx: number) => setActiveIndex(idx);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="font-display text-xs tracking-[0.3em] uppercase text-[#946D22]">
            Cherished Moments &amp; Traditions
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-[#4A0E17]">
            Wedding Gallery
          </h2>
          <FloralSectionDivider variant="gold" />
        </motion.div>

        {/* Responsive Editorial Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (idx % 3) * 0.1 }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#C99E46]/50 bg-[#EFE3CE] text-left shadow-[0_14px_38px_rgba(74,14,23,0.12)] focus:outline-none focus:ring-2 focus:ring-[#C99E46]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A060B]/80 via-[#2A060B]/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

              <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E7CB83]/50 bg-[#2A060B]/60 text-[#FAF4E8] opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-display text-[10px] tracking-[0.25em] uppercase text-[#E7CB83]">
                  {item.category}
                </span>
                <p className="mt-1 font-serif text-lg leading-snug text-[#FAF4E8]">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox with Touch Swipe & Keyboard Controls */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 45) {
                if (delta > 0) showPrev();
                else showNext();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D0408]/94 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery lightbox"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute right-4 top-4 sm:right-8 sm:top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E7CB83]/45 bg-[#34080F]/80 text-[#FAF4E8] transition hover:bg-[#6E1A27]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E7CB83]/45 bg-[#34080F]/80 text-[#FAF4E8] transition hover:bg-[#6E1A27]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x > 60) showPrev();
                else if (info.offset.x < -60) showNext();
              }}
              className="relative flex max-h-[84vh] w-full max-w-4xl flex-col items-center"
            >
              <div className="relative h-[62vh] sm:h-[72vh] w-full overflow-hidden rounded-2xl border border-[#C99E46]/50 bg-[#2A060B] shadow-2xl">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col items-center text-center">
                <p className="font-serif text-lg sm:text-xl text-[#FAF4E8]">
                  {activeItem.caption}
                </p>
                <span className="mt-1 font-display text-[11px] tracking-[0.24em] uppercase text-[#E7CB83]">
                  {activeIndex + 1} / {items.length} · Swipe or use arrows
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E7CB83]/45 bg-[#34080F]/80 text-[#FAF4E8] transition hover:bg-[#6E1A27]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
