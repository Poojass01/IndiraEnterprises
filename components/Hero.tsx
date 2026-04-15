"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image:
      "/Renovation/1a.webp",
    title: "Premium Renovation Craftsmanship",
    subtitle: "Indira Enterprises",
    description:
      "Expert solutions in renovation, waterproofing, epoxy flooring, and structural strengthening for residential and commercial spaces.",
  },
  {
    image:
      "/WaterProofing/water1.png",
    title: "Waterproofing & Coating Solutions",
    subtitle: "Shield Your Structures",
    description:
      "Advanced cementitious, bituminous, and polyurethane waterproofing coatings that protect your buildings from rain, moisture, and underground water infiltration.",
  },
  {
    image:
      "/EpoxyFlooring/1.webp",
    title: "Epoxy Flooring & Floor Densifier",
    subtitle: "Durable & Stunning Floors",
    description:
      "High-performance, chemical-resistant epoxy flooring and concrete densifiers that are durable, stain-proof, and visually striking for any space.",
  },
  {
    image:
      "/RetroAndRehabi/1.webp",
    title: "Structural Strengthening & Retrofitting",
    subtitle: "Build Stronger, Live Better",
    description:
      "Comprehensive rehabilitation, retrofitting, PU injection, and chemical anchoring services to reinforce and upgrade your structures to modern standards.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden bg-navy">
      {/* Background slides */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.45, 0, 0.55, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="max-w-2xl space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.08] border border-white/10 rounded-full text-xs font-semibold tracking-wide text-teal">
                {slides[current].subtitle}
              </span>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-tight">
                {slides[current].title}
              </h1>

              <p className="max-w-xl text-lg text-slate-300 leading-relaxed">
                {slides[current].description}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#contact"
                  className="btn-premium rounded-full px-8 py-3 text-white font-semibold bg-gradient-to-r from-royal to-teal shadow-lg shadow-royal/25 hover:shadow-2xl transition"
                >
                  Start Project
                </a>
                <a
                  href="#services"
                  className="rounded-full px-8 py-3 text-slate-200 glass-card hover:shadow-lg transition"
                >
                  Explore Services
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 border border-white/10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 border border-white/10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`relative h-2 rounded-full transition-all duration-500 ${
              i === current
                ? "w-10 bg-teal"
                : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          >
            {i === current && (
              <motion.div
                className="absolute inset-0 rounded-full bg-teal"
                layoutId="carousel-dot"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/10">
        <motion.div
          key={current}
          className="h-full bg-gradient-to-r from-royal to-teal"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
        />
      </div>
    </section>
  );
}
