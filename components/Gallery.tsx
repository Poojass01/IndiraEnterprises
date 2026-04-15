"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const galleryItems = [
  {
    title: "Commercial Building Renovation",
    category: "Renovation",
    color: "from-royal to-teal",
    image:
      "/Renovation/1.webp",
  },
  {
    title: "Terrace Waterproofing",
    category: "Waterproofing",
    color: "from-teal to-teal-light",
    image:
      "/WaterProofing/water1.png",
  },
  {
    title: "Industrial Epoxy Flooring",
    category: "Epoxy Flooring",
    color: "from-gold to-gold-light",
    image:
      "/EpoxyFlooring/1.webp",
  },
{
    title: "Basement Leak Treatment",
    category: "PU Injection",
    color: "from-teal-light to-royal",
    image:
      "/PUinjection/image.png",
  },
  {
    title: "Residential Transformation",
    category: "Renovation",
    color: "from-gold-light to-teal",
    image:
      "/Renovation/1a.webp",
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const navigateLightbox = useCallback(
    (direction: "prev" | "next") => {
      if (selectedIndex === null) return;
      if (direction === "prev") {
        setSelectedIndex(selectedIndex === 0 ? galleryItems.length - 1 : selectedIndex - 1);
      } else {
        setSelectedIndex(selectedIndex === galleryItems.length - 1 ? 0 : selectedIndex + 1);
      }
    },
    [selectedIndex]
  );

  return (
    <section
      id="gallery"
      className="relative py-8 md:py-12 lg:py-14 section-gradient-1 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-teal/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-royal/[0.03] rounded-full blur-[100px]" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-teal glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            Our Work
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Project <span className="gradient-text">Gallery</span>
          </h2>

          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-teal to-transparent rounded-full" />

          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            A showcase of our completed projects — transformations that speak
            for themselves.
          </p>
        </AnimatedSection>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {galleryItems.map((item, index) => (
            <AnimatedSection
              key={item.title}
              delay={index * 0.08}
              className={index === 0 || index === 3 ? "sm:row-span-2" : ""}
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-white/20 transition-all duration-500 ${
                  index === 0 || index === 3
                    ? "aspect-[4/3] sm:aspect-auto sm:h-full"
                    : "aspect-[4/3]"
                }`}
                onClick={() => setSelectedIndex(index)}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Category badge - top left */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="text-[10px] sm:text-xs font-semibold text-white/90 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 tracking-wide uppercase">
                    {item.category}
                  </span>
                </div>

                {/* Expand icon - top right */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
                    <Expand className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Content - bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <div className="mt-2 w-0 group-hover:w-12 h-0.5 bg-gradient-to-r from-teal to-transparent rounded-full transition-all duration-700" />
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedIndex(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Navigation arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("prev");
              }}
              className="absolute left-2 sm:left-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 border border-white/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("next");
              }}
              className="absolute right-2 sm:right-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 border border-white/10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              className="relative w-full max-w-4xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              key={selectedIndex}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                <motion.img
                  src={galleryItems[selectedIndex].image}
                  alt={galleryItems[selectedIndex].title}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ scale: 1.05, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Subtle color overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${galleryItems[selectedIndex].color} opacity-[0.08]`}
                />

                {/* Bottom gradient for text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Text content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <motion.span
                    className="inline-block text-[10px] sm:text-xs font-semibold text-teal bg-teal/10 backdrop-blur-md px-3 py-1 rounded-full border border-teal/20 tracking-wide uppercase mb-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    {galleryItems[selectedIndex].category}
                  </motion.span>
                  <motion.h3
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {galleryItems[selectedIndex].title}
                  </motion.h3>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setSelectedIndex(null)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-xl bg-black/30 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-black/50 transition-all duration-300 border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Image counter */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 text-xs text-white/60 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 font-medium">
                  {selectedIndex + 1} / {galleryItems.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}